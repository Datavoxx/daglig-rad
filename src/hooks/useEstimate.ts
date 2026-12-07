import { useState, useCallback, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { EstimateItem } from "@/components/estimates/EstimateTable";

/** Tillval: same shape as an offer line item, but never included in totals. */
export type EstimateAddon = EstimateItem & {
  name: string;
  price: number;
  is_selected: boolean;
  /** Name of the Tillval group this row belongs to, e.g. "Tillval 1 - Bygga garderob" */
  group: string;
};

export function addonFromRow(addon: any): EstimateAddon {
  const d = (addon.item_data || {}) as Partial<EstimateItem> & { group?: string };
  const price = Number(addon.price) || 0;
  const item: EstimateItem = {
    id: addon.id || crypto.randomUUID(),
    article: d.article ?? "",
    description: d.description ?? addon.description ?? addon.name ?? "",
    show_only_total: d.show_only_total ?? false,
    moment: d.moment ?? addon.name ?? "",
    type: d.type ?? "material",
    quantity: d.quantity ?? 1,
    unit: d.unit ?? "st",
    hours: d.hours ?? null,
    unit_price: d.unit_price ?? price,
    subtotal: d.subtotal ?? price,
    comment: d.comment ?? "",
    uncertainty: d.uncertainty ?? "medium",
    sort_order: addon.sort_order || 0,
    rot_eligible: d.rot_eligible ?? false,
    rut_eligible: d.rut_eligible ?? false,
    markup_enabled: false,
    markup_percent: 0,
  };
  return { ...item, name: addon.name || item.description, price: item.subtotal, is_selected: false, group: d.group || addon.group || "Tillval" };
}

export interface EstimateState {
  projectId: string;
  templateId: string | null;
  scope: string;
  introductionText: string;
  closingText: string;
  assumptions: string[];
  uncertainties: string[];
  items: EstimateItem[];
  addons: EstimateAddon[];
  markupPercent: number;
  rotEnabled: boolean;
  rotPercent: number;
  rutEnabled: boolean;
  rutPercent: number;
  transcript: string;
  status: "draft" | "completed";
  // Reference & advanced settings
  ourReference: string;
  ourReferencePhone: string;
  paymentTermsDays: number;
  validDays: number;
  vatPercent: number;
  hideUnitPrice: boolean;
  logoUrl: string | null;
  // Manual mode fields
  manualProjectName: string;
  manualClientName: string;
  manualAddress: string;
}

export interface ManualEstimateData {
  projectName: string;
  clientName: string;
  address: string;
}

const initialState: EstimateState = {
  projectId: "",
  templateId: null,
  scope: "",
  introductionText: "",
  closingText: "",
  assumptions: [],
  uncertainties: [],
  items: [],
  addons: [],
  markupPercent: 0,
  rotEnabled: false,
  rotPercent: 30,
  rutEnabled: false,
  rutPercent: 50,
  transcript: "",
  status: "draft",
  ourReference: "",
  ourReferencePhone: "",
  paymentTermsDays: 10,
  validDays: 30,
  vatPercent: 25,
  hideUnitPrice: false,
  logoUrl: null,
  manualProjectName: "",
  manualClientName: "",
  manualAddress: "",
};

export function useEstimate(projectId: string | null, manualData?: ManualEstimateData, estimateId?: string | null) {
  const queryClient = useQueryClient();
  const isManualMode = !projectId && !!manualData;
  
  // Track the created estimate ID for manual mode
  const [createdEstimateId, setCreatedEstimateId] = useState<string | null>(estimateId || null);
  
  const [state, setState] = useState<EstimateState>(() => ({
    ...initialState,
    projectId: projectId || "",
    manualProjectName: manualData?.projectName || "",
    manualClientName: manualData?.clientName || "",
    manualAddress: manualData?.address || "",
  }));

  // The effective estimate ID to use for fetching/saving
  const effectiveEstimateId = estimateId || createdEstimateId;

  // Fetch existing estimate
  const { data: existingEstimate, isLoading } = useQuery({
    queryKey: ["project-estimate", projectId, effectiveEstimateId],
    queryFn: async () => {
      // If we have a specific estimate ID, fetch it directly
      if (effectiveEstimateId) {
        const { data: estimate, error } = await supabase
          .from("project_estimates")
          .select("*")
          .eq("id", effectiveEstimateId)
          .maybeSingle();
        
        if (error) throw error;
        if (!estimate) return null;

        // Fetch items and addons
        const [itemsRes, addonsRes] = await Promise.all([
          supabase
            .from("estimate_items")
            .select("*")
            .eq("estimate_id", estimate.id)
            .order("sort_order", { ascending: true }),
          supabase
            .from("estimate_addons")
            .select("*")
            .eq("estimate_id", estimate.id)
            .order("sort_order", { ascending: true }),
        ]);

        return { ...estimate, items: itemsRes.data || [], addons: addonsRes.data || [] };
      }
      
      // Otherwise fetch by project_id
      if (!projectId) return null;
      
      const { data: estimate, error } = await supabase
        .from("project_estimates")
        .select("*")
        .eq("project_id", projectId)
        .order("version", { ascending: false })
        .limit(1)
        .maybeSingle();
      
      if (error) throw error;
      if (!estimate) return null;

      // Fetch items
      const { data: items, error: itemsError } = await supabase
        .from("estimate_items")
        .select("*")
        .eq("estimate_id", estimate.id)
        .order("sort_order", { ascending: true });
      
      if (itemsError) throw itemsError;

      // Fetch addons
      const { data: addons, error: addonsError } = await supabase
        .from("estimate_addons")
        .select("*")
        .eq("estimate_id", estimate.id)
        .order("sort_order", { ascending: true });
      
      if (addonsError) throw addonsError;

      return { ...estimate, items: items || [], addons: addons || [] };
    },
    enabled: !!projectId || !!effectiveEstimateId,
  });

  // Load existing estimate into state
  useEffect(() => {
    if (existingEstimate) {
      setState((prev) => ({
        ...prev,
        projectId: projectId || "",
        templateId: existingEstimate.template_id || null,
        scope: existingEstimate.scope || "",
        introductionText: (existingEstimate as any).introduction_text || "",
        closingText: (existingEstimate as any).closing_text || "",
        assumptions: (existingEstimate.assumptions as string[]) || [],
        uncertainties: (existingEstimate.uncertainties as string[]) || [],
        items: existingEstimate.items.map((item: any) => {
          // For labor items: use hours if present, otherwise fall back to quantity
          const effectiveHours = item.type === "labor" 
            ? (item.hours ?? item.quantity ?? null)
            : item.hours;
          
          return {
            id: item.id,
            article: item.article || "",
            description: item.description || item.moment || "",
            show_only_total: item.show_only_total || false,
            moment: item.moment,
            type: item.type,
            quantity: item.quantity,
            unit: item.unit,
            hours: effectiveHours,
            unit_price: Number(item.unit_price) || 0,
            subtotal: Number(item.subtotal) || 0,
            comment: item.comment || "",
            uncertainty: item.uncertainty || "medium",
            sort_order: item.sort_order,
            rot_eligible: item.rot_eligible ?? false,
            rut_eligible: item.rut_eligible ?? false,
            markup_enabled: item.markup_enabled ?? false,
            markup_percent: Number(item.markup_percent) || 0,
          };
        }),
        addons: existingEstimate.addons.map((addon: any) => addonFromRow(addon)),
        markupPercent: Number(existingEstimate.markup_percent) || 0,
        rotEnabled: existingEstimate.rot_enabled || false,
        rotPercent: Number(existingEstimate.rot_percent) || 30,
        rutEnabled: (existingEstimate as any).rut_enabled || false,
        rutPercent: Number((existingEstimate as any).rut_percent) || 50,
        transcript: existingEstimate.original_transcript || "",
        status: (existingEstimate.status as "draft" | "completed") || "draft",
        ourReference: (existingEstimate as any).our_reference || "",
        ourReferencePhone: (existingEstimate as any).our_reference_phone || "",
        paymentTermsDays: Number((existingEstimate as any).payment_terms_days ?? 10),
        validDays: Number((existingEstimate as any).valid_days ?? 30),
        vatPercent: Number((existingEstimate as any).vat_percent ?? 25),
        hideUnitPrice: (existingEstimate as any).hide_unit_price ?? false,
        logoUrl: (existingEstimate as any).logo_url ?? null,
        // Preserve manual fields from existing estimate if available
        manualProjectName: (existingEstimate as any).manual_project_name || prev.manualProjectName || "",
        manualClientName: (existingEstimate as any).manual_client_name || prev.manualClientName || "",
        manualAddress: (existingEstimate as any).manual_address || prev.manualAddress || "",
      }));
    } else if (projectId) {
      setState((prev) => ({ ...initialState, projectId, manualProjectName: prev.manualProjectName, manualClientName: prev.manualClientName, manualAddress: prev.manualAddress }));
    } else if (isManualMode) {
      // Manual mode without existing estimate - keep manual data
      setState((prev) => ({
        ...initialState,
        projectId: "",
        manualProjectName: manualData?.projectName || "",
        manualClientName: manualData?.clientName || "",
        manualAddress: manualData?.address || "",
      }));
    }
  }, [existingEstimate, projectId, isManualMode, manualData]);

  // Tax deduction limits (2026)
  const ROT_MAX = 50000;
  const RUT_MAX = 75000;
  const COMBINED_MAX = 75000;

  // Calculate totals
  const calculateTotals = useCallback(() => {
    const laborCost = state.items
      .filter((item) => item.type === "labor")
      .reduce((sum, item) => sum + (item.subtotal || 0), 0);
    
    // ROT-eligible labor cost (only items marked as rot_eligible)
    const rotEligibleLaborCost = state.items
      .filter((item) => item.type === "labor" && item.rot_eligible)
      .reduce((sum, item) => sum + (item.subtotal || 0), 0);
    
    // RUT-eligible labor cost (only items marked as rut_eligible)
    const rutEligibleLaborCost = state.items
      .filter((item) => item.type === "labor" && (item as any).rut_eligible)
      .reduce((sum, item) => sum + (item.subtotal || 0), 0);
    
    const materialCost = state.items
      .filter((item) => item.type === "material")
      .reduce((sum, item) => sum + (item.subtotal || 0), 0);
    
    const subcontractorCost = state.items
      .filter((item) => item.type === "subcontractor")
      .reduce((sum, item) => sum + (item.subtotal || 0), 0);

    // Tillval are optional for the customer and never part of the total
    const addonsCost = state.addons.reduce((sum, addon) => sum + (addon.subtotal || 0), 0);

    const subtotal = laborCost + materialCost + subcontractorCost;
    
    // Per-item markup calculation
    const hasAnyMarkupEnabled = state.items.some(item => item.markup_enabled);

    const markupFromItems = state.items.reduce((sum, item) => {
      if (item.markup_enabled && item.markup_percent > 0) {
        return sum + ((item.subtotal || 0) * (item.markup_percent / 100));
      }
      return sum;
    }, 0);

    const markup = hasAnyMarkupEnabled ? markupFromItems : 0;
    const totalExclVat = subtotal + markup;
    const vatRate = (state.vatPercent ?? 25) / 100;
    const vat = totalExclVat * vatRate;
    const totalInclVat = totalExclVat + vat;

    // ROT calculation with cap
    const rotEligibleLaborWithVat = rotEligibleLaborCost * (1 + vatRate);
    const rotAmountRaw = state.rotEnabled ? rotEligibleLaborWithVat * (state.rotPercent / 100) : 0;
    const rotAmount = Math.min(rotAmountRaw, ROT_MAX);
    
    // RUT calculation with cap (always 50%)
    const rutEligibleLaborWithVat = rutEligibleLaborCost * (1 + vatRate);
    const rutAmountRaw = state.rutEnabled ? rutEligibleLaborWithVat * 0.5 : 0;
    const rutAmount = Math.min(rutAmountRaw, RUT_MAX);
    
    // Combined cap
    const combinedDeduction = Math.min(rotAmount + rutAmount, COMBINED_MAX);
    const amountToPay = totalInclVat - combinedDeduction;

    return {
      laborCost,
      rotEligibleLaborCost,
      rutEligibleLaborCost,
      materialCost,
      subcontractorCost,
      addonsCost,
      subtotal,
      markup,
      totalExclVat,
      vat,
      totalInclVat,
      rotAmount,
      rutAmount,
      combinedDeduction,
      amountToPay,
    };
  }, [state.items, state.addons, state.markupPercent, state.rotEnabled, state.rotPercent, state.rutEnabled, state.vatPercent]);

  // Advanced settings updaters
  const updateAdvanced = useCallback((patch: Partial<EstimateState>) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  // Update functions
  const updateScope = useCallback((scope: string) => {
    setState((prev) => ({ ...prev, scope }));
  }, []);

  const updateIntroduction = useCallback((introductionText: string) => {
    setState((prev) => ({ ...prev, introductionText }));
  }, []);

  const updateClosing = useCallback((closingText: string) => {
    setState((prev) => ({ ...prev, closingText }));
  }, []);

  const updateAssumptions = useCallback((assumptions: string[]) => {
    setState((prev) => ({ ...prev, assumptions }));
  }, []);

  const updateItems = useCallback((items: EstimateItem[]) => {
    setState((prev) => ({ ...prev, items }));
  }, []);

  const updateAddons = useCallback((addons: EstimateAddon[]) => {
    setState((prev) => ({ ...prev, addons }));
  }, []);

  const toggleAddon = useCallback((addonId: string) => {
    setState((prev) => ({
      ...prev,
      addons: prev.addons.map((addon) =>
        addon.id === addonId ? { ...addon, is_selected: !addon.is_selected } : addon
      ),
    }));
  }, []);

  const addAddon = useCallback((name: string, price: number, description?: string) => {
    const newAddon: EstimateAddon = addonFromRow({ name, description, price, sort_order: state.addons.length });
    setState((prev) => ({ ...prev, addons: [...prev.addons, newAddon] }));
  }, [state.addons.length]);

  const removeAddon = useCallback((addonId: string) => {
    setState((prev) => ({
      ...prev,
      addons: prev.addons.filter((addon) => addon.id !== addonId),
    }));
  }, []);

  const updateMarkup = useCallback((markupPercent: number) => {
    setState((prev) => ({ ...prev, markupPercent }));
  }, []);

  const updateRot = useCallback((enabled: boolean, percent?: number) => {
    setState((prev) => ({
      ...prev,
      rotEnabled: enabled,
      rotPercent: percent ?? prev.rotPercent,
    }));
  }, []);

  const updateRut = useCallback((enabled: boolean) => {
    setState((prev) => ({
      ...prev,
      rutEnabled: enabled,
    }));
  }, []);

  const updateTemplateId = useCallback((templateId: string | null) => {
    setState((prev) => ({ ...prev, templateId }));
  }, []);

  const updateManualProjectName = useCallback((name: string) => {
    setState((prev) => ({ ...prev, manualProjectName: name }));
  }, []);

  const updateManualClientName = useCallback((name: string) => {
    setState((prev) => ({ ...prev, manualClientName: name }));
  }, []);

  const updateManualAddress = useCallback((address: string) => {
    setState((prev) => ({ ...prev, manualAddress: address }));
  }, []);

  const updateStatus = useCallback((status: "draft" | "completed") => {
    setState((prev) => ({ ...prev, status }));
  }, []);

  const reset = useCallback(() => {
    setState({
      ...initialState,
      projectId: projectId || "",
      manualProjectName: manualData?.projectName || "",
      manualClientName: manualData?.clientName || "",
      manualAddress: manualData?.address || "",
    });
  }, [projectId, manualData]);

  // Save mutation
  const saveMutation = useMutation({
    mutationFn: async () => {
      // Get current user for RLS
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) {
        throw new Error("Du måste vara inloggad för att spara offerter");
      }

      let existing: { id: string; version: number } | null = null;
      
      // First check if we have an existing estimate ID (from createdEstimateId or passed in)
      if (effectiveEstimateId) {
        const { data } = await supabase
          .from("project_estimates")
          .select("id, version")
          .eq("id", effectiveEstimateId)
          .maybeSingle();
        existing = data;
      } else if (projectId) {
        // Fallback to project_id lookup
        const { data } = await supabase
          .from("project_estimates")
          .select("id, version")
          .eq("project_id", projectId)
          .order("version", { ascending: false })
          .limit(1)
          .maybeSingle();
        existing = data;
      }

      const totals = calculateTotals();

      const estimateData = {
        user_id: userData.user.id,
        project_id: projectId || null,
        template_id: state.templateId,
        scope: state.scope,
        introduction_text: state.introductionText,
        closing_text: state.closingText,
        assumptions: JSON.parse(JSON.stringify(state.assumptions)),
        uncertainties: JSON.parse(JSON.stringify(state.uncertainties)),
        labor_cost: totals.laborCost,
        material_cost: totals.materialCost,
        subcontractor_cost: totals.subcontractorCost,
        markup_percent: state.markupPercent,
        total_excl_vat: totals.totalExclVat,
        total_incl_vat: totals.totalInclVat,
        original_transcript: state.transcript,
        rot_enabled: state.rotEnabled,
        rot_percent: state.rotPercent,
        rut_enabled: state.rutEnabled,
        rut_percent: state.rutPercent,
        version: existing ? (existing.version || 1) : 1,
        status: state.status,
        our_reference: state.ourReference || null,
        our_reference_phone: state.ourReferencePhone || null,
        payment_terms_days: state.paymentTermsDays,
        valid_days: state.validDays,
        vat_percent: state.vatPercent,
        hide_unit_price: state.hideUnitPrice,
        logo_url: state.logoUrl,
        // Manual mode fields
        manual_project_name: isManualMode ? state.manualProjectName : null,
        manual_client_name: isManualMode ? state.manualClientName : null,
        manual_address: isManualMode ? state.manualAddress : null,
      };

      let estimateId: string;

      if (existing) {
        const { error } = await supabase
          .from("project_estimates")
          .update(estimateData)
          .eq("id", existing.id);
        if (error) throw error;
        estimateId = existing.id;

        // Delete old items and addons
        await Promise.all([
          supabase.from("estimate_items").delete().eq("estimate_id", existing.id),
          supabase.from("estimate_addons").delete().eq("estimate_id", existing.id),
        ]);
      } else {
        const { data: newEstimate, error } = await supabase
          .from("project_estimates")
          .insert(estimateData)
          .select("id")
          .single();
        if (error) throw error;
        estimateId = newEstimate.id;
      }

      // Insert items
      if (state.items.length > 0) {
        const itemsToInsert = state.items.map((item, index) => ({
          estimate_id: estimateId,
          article: item.article || null,
          description: item.description || null,
          show_only_total: item.show_only_total || false,
          moment: item.moment || item.description,
          type: item.type,
          quantity: item.quantity,
          unit: item.unit,
          hours: item.hours,
          unit_price: item.unit_price,
          subtotal: item.subtotal,
          comment: item.comment,
          uncertainty: item.uncertainty,
          sort_order: index,
          rot_eligible: item.rot_eligible ?? false,
          markup_percent: item.markup_percent ?? null,
        }));
        const { error } = await supabase.from("estimate_items").insert(itemsToInsert);
        if (error) throw error;
      }

      // Insert addons
      if (state.addons.length > 0) {
        const addonsToInsert = state.addons.map((addon, index) => {
          const { name: _n, price: _p, is_selected: _s, ...item } = addon;
          return {
            estimate_id: estimateId,
            name: addon.description || addon.article || addon.name || "Tillval",
            description: addon.description || null,
            price: addon.subtotal || 0,
            is_selected: false,
            sort_order: index,
            item_data: { ...item, sort_order: index } as any,
          };
        });
        const { error } = await supabase.from("estimate_addons").insert(addonsToInsert);
        if (error) throw error;
      }

      return estimateId;
    },
    onSuccess: (newEstimateId: string) => {
      // Store the created estimate ID for future saves
      if (!effectiveEstimateId && newEstimateId) {
        setCreatedEstimateId(newEstimateId);
      }
      queryClient.invalidateQueries({ queryKey: ["project-estimate", projectId, effectiveEstimateId] });
      queryClient.invalidateQueries({ queryKey: ["saved-estimates"] });
      toast.success("Offerten har sparats");
    },
    onError: (error) => {
      console.error("Failed to save estimate:", error);
      toast.error("Kunde inte spara offerten");
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async () => {
      // Delete by estimate ID if available, otherwise by project_id
      if (effectiveEstimateId) {
        const { error } = await supabase
          .from("project_estimates")
          .delete()
          .eq("id", effectiveEstimateId);
        if (error) throw error;
      } else if (projectId) {
        const { error } = await supabase
          .from("project_estimates")
          .delete()
          .eq("project_id", projectId);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project-estimate", projectId, effectiveEstimateId] });
      queryClient.invalidateQueries({ queryKey: ["saved-estimates"] });
      setCreatedEstimateId(null);
      reset();
      toast.success("Offerten har raderats");
    },
    onError: (error) => {
      console.error("Failed to delete estimate:", error);
      toast.error("Kunde inte radera offerten");
    },
  });

  return {
    state,
    isLoading,
    hasExistingEstimate: !!existingEstimate,
    totals: calculateTotals(),
    
    // Update functions
    updateScope,
    updateIntroduction,
    updateClosing,
    updateAssumptions,
    updateItems,
    updateAddons,
    toggleAddon,
    addAddon,
    removeAddon,
    updateMarkup,
    updateRot,
    updateRut,
    updateTemplateId,
    updateManualProjectName,
    updateManualClientName,
    updateManualAddress,
    updateStatus,
    updateAdvanced,
    reset,
    setState,
    
    // Mutations
    save: saveMutation.mutate,
    saveAsync: saveMutation.mutateAsync,
    isSaving: saveMutation.isPending,
    delete: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,
  };
}
