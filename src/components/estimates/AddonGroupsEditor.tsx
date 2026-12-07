import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EstimateTable, type EstimateItem } from "./EstimateTable";
import { addonFromRow, type EstimateAddon } from "@/hooks/useEstimate";
import { groupAddons } from "@/lib/addonGroups";

interface Props {
  addons: EstimateAddon[];
  onChange: (addons: EstimateAddon[]) => void;
}

/** Several named Tillval, each with its own rows. Never part of the total. */
export function AddonGroupsEditor({ addons, onChange }: Props) {
  const groups = groupAddons(addons);

  const toAddon = (it: EstimateItem, group: string): EstimateAddon => ({
    ...it,
    markup_enabled: false,
    markup_percent: 0,
    name: it.description || it.article || group,
    price: it.subtotal || 0,
    is_selected: false,
    group,
  });

  const replaceGroup = (name: string, items: EstimateAddon[]) => {
    const out: EstimateAddon[] = [];
    let inserted = false;
    for (const g of groups) {
      if (g.name === name) {
        out.push(...items);
        inserted = true;
      } else out.push(...g.items);
    }
    if (!inserted) out.push(...items);
    onChange(out);
  };

  const addGroup = () => {
    let n = groups.length + 1;
    while (groups.some((g) => g.name === `Tillval ${n}`)) n++;
    const name = `Tillval ${n}`;
    onChange([...addons, { ...addonFromRow({ name: "", price: 0, sort_order: addons.length }), group: name }]);
  };

  const renameGroup = (oldName: string, newName: string) => {
    onChange(addons.map((a) => ((a.group || "Tillval") === oldName ? { ...a, group: newName } : a)));
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-1.5">
        <div className="h-1 w-1 rounded-full bg-primary" />
        <h2 className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Tillval</h2>
        <span className="text-[11px] text-muted-foreground">– ingår ej i totalsumman</span>
      </div>

      {groups.map((g, idx) => (
        <div key={idx} className="space-y-2 rounded-lg border border-border/60 p-3">
          <div className="flex items-center gap-2">
            <input
              value={g.name}
              onChange={(e) => renameGroup(g.name, e.target.value)}
              placeholder="Namn på tillvalet, t.ex. Tillval 1 – Bygga garderob"
              className="flex-1 bg-transparent text-sm font-semibold outline-none focus:ring-1 focus:ring-primary/40 rounded px-1"
            />
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              aria-label="Ta bort tillval"
              onClick={() => onChange(addons.filter((a) => (a.group || "Tillval") !== g.name))}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <EstimateTable
            items={g.items}
            onItemsChange={(items) => replaceGroup(g.name, items.map((it) => toAddon(it, g.name)))}
            rotEnabled={false}
            rutEnabled={false}
          />
        </div>
      ))}

      <Button variant="outline" size="sm" onClick={addGroup}>
        <Plus className="h-4 w-4 mr-1" />
        Nytt tillval
      </Button>
    </section>
  );
}
