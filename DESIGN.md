# Tutoteamsys — Design

Référence rapide pour l'implémentation UI. Détail complet : [`docs/design-reference.md`](docs/design-reference.md) et section 8 de [`docs/product-spec.md`](docs/product-spec.md).

## Direction

Application de connaissance premium, fiable, experte, pédagogique, calme — jamais "gadget IA". Sidebar bleu nuit permanente sur desktop, contenu clair, violet comme couleur d'action, cartes blanches lisibles, code sur fond sombre, blocs pédagogiques colorés selon leur fonction.

## Tokens (source de vérité : `src/styles/tokens.css`)

```css
--navy-950: #10172a;
--navy-900: #151e34;
--surface: #ffffff;
--canvas: #f6f7fb;
--text-strong: #172033;
--text: #344054;
--text-muted: #667085;
--border: #e5e7ef;
--purple-700: #6d28d9;
--purple-600: #7c3aed;
--purple-500: #8b5cf6;
--purple-100: #ede9fe;
--purple-50: #f6f3ff;
--success: #15803d;
--success-bg: #ecfdf3;
--warning: #b45309;
--warning-bg: #fff7e6;
--danger: #b42318;
--danger-bg: #fef3f2;
--info: #2563eb;
--info-bg: #eff6ff;
```

Gradient hero :

```css
background:
  radial-gradient(circle at 82% 20%, rgba(196, 181, 253, 0.55), transparent 34%),
  linear-gradient(120deg, #6d28d9 0%, #7c3aed 48%, #9f67f8 100%);
```

## Typographie

- Interface et lecture : **Manrope**.
- Code : **JetBrains Mono**.
- Jamais Inter par défaut. Interlignage généreux pour les tutoriels, titres courts et hiérarchisés.

## Icônes

Lucide uniquement.

## Logo

`T` stylisé dans un hexagone/carré arrondi, SVG original (`src/components/layout/logo.tsx`), pas de copie d'un logo existant.

## Composants pédagogiques

`StepHeader`, `WhyBlock`, `PrerequisiteBlock`, `MandatoryBlock`, `RecommendationBlock`, `FieldExperienceBlock`, `WarningBlock`, `CommonMistakeBlock`, `ValidationBlock`, `ChecklistBlock`, `CodeBlock`, `DataLayerExample`, `ScreenshotBlock`/`AnnotatedImageBlock`, `TableBlock`, `GlossaryTerm`, `DecisionBlock`, `TroubleshootingBlock`, `SourceBlock`, `RelatedTutorials`, `CompletionPanel`.

Code couleur : violet = action/concept principal, bleu = information, vert = validation, ambre = vigilance, rouge = erreur/blocage, gris = contexte secondaire. Ne pas transformer chaque paragraphe en carte — les cartes séparent des unités qui le méritent fonctionnellement.

## Largeurs et responsive

Corps de lecture ≈ 720–820px. Sidebar 248–280px sur desktop, drawer sur mobile. Sommaire sticky à droite sur desktop, accordéon sur mobile. Tester 320/360/390/430/768/1024/1280/1440px — aucun débordement horizontal, aucune information seulement au survol.

## Accessibilité

Cible WCAG 2.2 AA : navigation clavier complète, focus visible, structure de titres cohérente, contraste suffisant, `prefers-reduced-motion` respecté, alternatives textuelles, pas de couleur comme seul porteur d'information.
