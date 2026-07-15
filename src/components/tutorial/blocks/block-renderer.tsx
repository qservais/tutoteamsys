import {
  AlertTriangle,
  HelpCircle,
  ListChecks,
  ShieldAlert,
  ThumbsUp,
  Users,
  XCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { CERTAINTY_LABELS } from "@/lib/content/labels";
import type { Source, TutorialBlock } from "@/types/content";

import { InfoBlock } from "./info-block";
import { CodeBlock } from "./code-block";
import { ChecklistBlockView } from "./checklist-block";
import { ValidationBlockView } from "./validation-block";
import { TroubleshootingBlockView } from "./troubleshooting-block";
import { DecisionBlockView } from "./decision-block";
import { TableBlockView } from "./table-block";
import { SourceBlockView } from "./source-block";
import { ImageBlockView } from "./image-block";

export function BlockRenderer({
  block,
  slug,
  sources,
}: {
  block: TutorialBlock;
  slug: string;
  sources: Source[];
}) {
  switch (block.type) {
    case "rich-text":
      return <p className="text-text text-sm leading-relaxed">{block.content}</p>;

    case "why":
      return (
        <InfoBlock variant="info" icon={HelpCircle} title="Pourquoi">
          {block.content}
        </InfoBlock>
      );

    case "prerequisite":
      return (
        <InfoBlock variant="neutral" icon={ListChecks} title="Prérequis">
          <ul className="list-disc space-y-1 pl-4">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </InfoBlock>
      );

    case "mandatory":
      return (
        <InfoBlock
          variant="purple"
          icon={ShieldAlert}
          title="Obligatoire"
          badge={<Badge variant="purple">{CERTAINTY_LABELS[block.certainty]}</Badge>}
        >
          {block.content}
        </InfoBlock>
      );

    case "recommendation":
      return (
        <InfoBlock
          variant="info"
          icon={ThumbsUp}
          title="Recommandation"
          badge={<Badge variant="info">{CERTAINTY_LABELS[block.certainty]}</Badge>}
        >
          {block.content}
        </InfoBlock>
      );

    case "field-experience":
      return (
        <InfoBlock
          variant="neutral"
          icon={Users}
          title="Retour d'expérience"
          badge={<Badge variant="neutral">{CERTAINTY_LABELS[block.certainty]}</Badge>}
        >
          {block.content}
        </InfoBlock>
      );

    case "warning":
      return (
        <InfoBlock variant="warning" icon={AlertTriangle} title="Vigilance">
          {block.content}
        </InfoBlock>
      );

    case "common-mistake":
      return (
        <InfoBlock variant="danger" icon={XCircle} title="Erreur fréquente">
          {block.content}
        </InfoBlock>
      );

    case "code":
    case "data-layer":
      return <CodeBlock block={block} />;

    case "checklist":
      return <ChecklistBlockView slug={slug} items={block.items} />;

    case "validation":
      return <ValidationBlockView slug={slug} checks={block.checks} />;

    case "troubleshooting":
      return <TroubleshootingBlockView cases={block.cases} />;

    case "decision":
      return <DecisionBlockView branches={block.branches} />;

    case "table":
      return <TableBlockView columns={block.columns} rows={block.rows} />;

    case "source":
      return <SourceBlockView sources={sources.filter((s) => block.sourceIds.includes(s.id))} />;

    case "image":
      return <ImageBlockView alt={block.alt} caption={block.caption} />;

    case "annotated-image":
      return <ImageBlockView alt={block.alt} annotations={block.annotations} />;

    default:
      return null;
  }
}
