=== Template Part Block ===
Contributors: cloudcatch, dkjensen
Tags: block, query loop, template part, post template, theme
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 0.0.0-development
License: GPL-3.0
License URI: https://github.com/cloudcatch/wp-block-template-part/blob/master/LICENSE

Render your theme's PHP template parts inside a Query Loop, so each post in the loop can use fully custom markup.

== Description ==

The Query Loop block is great for listing posts, but the Post Template inside it only lets you arrange blocks. When you need markup that blocks can't produce, such as custom card layouts, ACF fields, or data pulled from several sources, you are stuck.

**Template Part Block** adds a block that renders a PHP template file from your theme once for every post in the loop. You build the layout in code, and place it with the block editor.

= How it works =

1. Add a **Query Loop** block to a page or template.
2. Inside its **Post Template**, add the **Template Part** block.
3. In the block settings sidebar, choose which template part to render.
4. For each post in the loop, WordPress loads that template file with the global `$post` set to that post, so `the_title()`, `the_permalink()`, `get_field()` and other template tags work as they normally do in The Loop.

In the editor the template part is rendered on the server as a live preview. Links and forms in the preview are disabled, so you can click the block to select it without navigating away.

= Which template parts can I choose from? =

The block lists PHP files from your active theme (and its parent theme, if you use a child theme) that match either of these:

* Files inside a **template-parts** folder, for example `template-parts/card.php`
* Any PHP file with a `Template Part:` header comment, which also gives it a friendly name in the dropdown

Example of a template part header:

    <?php
    /**
     * Template Part: Post Card
     */

= Default template part =

If no template part is selected, the block falls back to `template-parts/content-{post-type}.php`, for example `template-parts/content-post.php`. You can change this default with a filter (see below).

= Requirements =

* The block can only be used inside the **Post Template** block of a Query Loop.
* Your theme needs at least one template part file to choose from.

= For developers =

Filters you can use in your theme or plugin:

* `wp_block_template_part_parts` - Modify the list of selectable template parts. Receives the parts array and the theme's PHP files.
* `wp_block_template_part_default` - Return the default template part slug used when none is selected, for example `template-parts/card`.
* `wp_block_template_part` - Modify the template part slug just before it is loaded. Receives the slug and the post object.
* `wp_block_template_part_content` - Modify the final HTML output of the block. Receives the HTML, the block instance and the block attributes.

Example: use one template part for every Template Part block that has no selection.

    add_filter( 'wp_block_template_part_default', function () {
    	return 'template-parts/card';
    } );

The plugin also adds a `template_part` field to the REST API responses of public post types, containing the rendered template part for that post.

The source code is on [GitHub](https://github.com/CloudCatch/wp-block-template-part).

== Installation ==

1. Upload the plugin to the `/wp-content/plugins/` directory, or install it from the Plugins screen in WordPress.
2. Activate the plugin through the **Plugins** screen.
3. Make sure your theme has template part files (see the description above).
4. Edit a page or template, add a **Query Loop**, and insert the **Template Part** block inside its Post Template.

== Screenshots ==

1. The Template Part block inside a Query Loop's Post Template, with the template part chosen in the settings sidebar.
2. The selectable template parts listed in the block settings.
3. The template part rendered on the front end for each post in the loop.

== Frequently Asked Questions ==

= Why can't I find the Template Part block? =

The block only appears inside a Query Loop's **Post Template** block. Add a Query Loop first, then open the inserter while the Post Template is selected.

= My template part dropdown is empty =

The plugin needs template files to list. Add PHP files to a `template-parts` folder in your theme, or add a `Template Part: Name` header comment to an existing file.

= Can I use it with a block theme? =

Yes, as long as the theme folder contains PHP template part files as described above. Block theme `.html` template parts are not supported by this block.

= What does it render when nothing is selected? =

In the editor you see a prompt to select a template part. On the front end the block uses the default template part, `template-parts/content-{post-type}.php`, or whatever you return from the `wp_block_template_part_default` filter.

= Why are links not clickable in the editor? =

This is intentional. The editor preview is non-interactive so that clicking inside it selects the block instead of following links or submitting forms.

== Changelog ==

See the [release notes on GitHub](https://github.com/CloudCatch/wp-block-template-part/releases).
