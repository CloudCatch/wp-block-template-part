# Template Part Block

A WordPress block that renders a PHP template part from your theme once for every post in a Query Loop.

Use it when the Post Template's block layout isn't enough and you want full control over each post's markup in code.

## Usage

1. Add a **Query Loop** block.
2. Inside its **Post Template**, add the **Template Part** block.
3. Choose a template part in the block settings.

Selectable parts are PHP files in your theme (or parent theme) that are inside `template-parts/` or have a `Template Part: Name` header comment. With no selection, the front end falls back to `template-parts/content-{post-type}.php`.

In the editor the part is server-rendered, with links and forms disabled.

## Filters

| Filter | Purpose |
| --- | --- |
| `wp_block_template_part_parts` | Modify the selectable template parts |
| `wp_block_template_part_default` | Default template part slug |
| `wp_block_template_part` | Modify the slug before loading |
| `wp_block_template_part_content` | Modify the block's HTML output |

## Development

```
npm ci
npm run build   # production build into build/
npm start       # watch mode
npm run package # build installable zip in dist/
```

Source is in `src/`. Requires WordPress 6.6+ (tested up to 7.2) and PHP 7.4+.
