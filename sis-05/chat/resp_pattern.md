## 1. Is Strategy or Adapter warranted?

**No.**

Strategy fits when interchangeable behaviour is chosen at runtime behind a common interface. Here the variation is static layout. There are three fixed categories, each rendered once in a known place in the template. Wrapping them in strategy objects or a category-to-renderer map would add indirection without removing any decisions. The only real "behaviour" is the decrypt hover, and it belongs to one category, so there is nothing to swap.

Adapter is for reconciling incompatible interfaces. Every item already shares one `Project` type from one local array, so there is nothing to adapt.

The duplication itself is small, about 15 lines: the image-with-fade block, the name/description pair, and the card shell. The cards also diverge on purpose. Products have status, Instagram, tags and the mascot. Community has a URL label and is always a link. They also use different image heights. A pattern would hide those deliberate differences, not simplify them.

## 2. Smallest change, and its cost

The one focused refactoring I'd consider is to **extract the cover image block (lines 74–82 / 131–139) into a small `ProjectCover.vue`**. Its props would be `src`, `alt` and `compact: boolean`.

- **Gain:** It removes the most literally duplicated markup. Changes to the fade, lazy-loading or alt text then happen in one place.
- **Cost:**
  - It adds one file and one prop.
  - The size difference (`h-40`/`h-12` vs `h-32`/`h-10`) must be chosen inside the component from full literal class strings, so Tailwind's purge still sees them. Passing `h-${n}` would break that.
  - You trade a few lines of duplication for a jump to another file when reading the section.

**I would not build a single `ProjectCard` with a `variant` prop.** It would gather `v-if="variant === …"` branches for status, Instagram, tags, the URL label and the link wrapper. That ends up longer and harder to change than the current two blocks.

The three `filter` calls and the paired enter/leave handlers are fine as they are. Their repetition is trivial and readable.

Leaving everything as is is also a defensible answer.

**Aside:** the hardcoded `project.id === 'cashually'` (line 89) is a bigger change-risk than the duplication. An optional `logo?: string` field in `Project` would fix it. It's a separate refactoring, so it falls outside your one-change budget.

## 3. What would change my answer

**Categories becoming open-ended or data-driven.** That could mean a CMS, or `ProjectCategory` growing beyond three with each new one needing its own card behaviour, such as fetching GitHub stars for community or a different click action.

At that point, a lightweight Strategy is justified: a map from category to card component, rendered via `<component :is="cardFor[project.category]">`. Adding a category would then become "add a component plus a map entry" instead of editing this template.

Similarly, if projects started coming from several external sources with different shapes, Adapter would earn its place at the data boundary in `data/projects.ts`, not in this component.

I have not run or tested anything. This is a reading of the code as shown.