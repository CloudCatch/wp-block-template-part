/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, SelectControl } from '@wordpress/components';
import { useDisabled } from '@wordpress/compose';
import { ServerSideRender } from '@wordpress/server-side-render';

export default function TemplatePartEdit( {
	attributes,
	setAttributes,
	context,
} ) {
	const { templatePart } = attributes;
	const { postId } = context;

	// Makes server-rendered markup (links, forms, etc.) non-interactive.
	const disabledRef = useDisabled();
	const blockProps = useBlockProps( { ref: disabledRef } );

	const templateParts = window.wpbtp?.templateParts;

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __(
						'Template Part Settings',
						'wp-block-template-part'
					) }
				>
					{ templateParts && (
						<SelectControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label={ __(
								'Template Part',
								'wp-block-template-part'
							) }
							value={ templatePart }
							onChange={ ( value ) =>
								setAttributes( { templatePart: value } )
							}
							options={ [
								{
									value: '',
									label: __(
										'Default',
										'wp-block-template-part'
									),
								},
								...Object.values( templateParts ).map(
									( item ) => ( {
										label: item.name,
										value: item.slug,
									} )
								),
							] }
						/>
					) }
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				{ ! templatePart && (
					<p>
						{ __(
							'Please select a template part',
							'wp-block-template-part'
						) }
					</p>
				) }
				{ templatePart && (
					<ServerSideRender
						block="wpbtp/template-part"
						attributes={ attributes }
						urlQueryArgs={ { postId } }
					/>
				) }
			</div>
		</>
	);
}
