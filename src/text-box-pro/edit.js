import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText, BlockControls, AlignmentToolbar, InspectorControls, PanelColorSettings, ContrastChecker } from '@wordpress/block-editor';
import { ToolbarGroup, ToolbarButton, ToolbarDropdownMenu, ColorPalette } from '@wordpress/components'
import './editor.scss';
import { PanelBody } from '@wordpress/components';
import { TextControl } from '@wordpress/components';
import { TextareaControl } from '@wordpress/components';
import { ToggleControl } from '@wordpress/components';
import { AnglePickerControl } from '@wordpress/components';
import { ColorPicker } from '@wordpress/components';
export default function Edit({ attributes, setAttributes }) {
	const { text, alignment, backgroundColor, textColor } = attributes;

	const handleChangeText = (text) => {
		setAttributes({ text })
	}
	const handleChangeAlignment = (alignment) => {
		setAttributes({ alignment })
	}
	const handleColorChange = (backgroundColor) => {
		setAttributes({ backgroundColor: backgroundColor })
	}

	const handleTextColor = (textColor) => {
		setAttributes({ textColor })
	}
	return (
		<>
			<InspectorControls>
				{/* <PanelBody title={__('Color Settings', 'text-box')}
					icon='admin-appearance'
					initialOpen
				>
					<TextControl
						label="Input Label"
						value={text}
						onChange={handleChangeText}
						help="help text"
					/>
					<TextareaControl
						label="Text Label"
						value={text}
						onChange={handleChangeText}
						help="help text"
					/>

					<ToggleControl label="Toggle Label" checked={true}
						onChange={() => { }}
					/>
					<AnglePickerControl />
					<ColorPicker
						color={backgroundColor}
						onChangeComplete={handleColorChange}
						value={backgroundColor}
					/>
					<ColorPalette
						colors={
							[
								{ name: "red", color: "#F00" },
								{ name: "black", color: "#000" },
								{ name: "white", color: "#FFFF" },
								{ name: "red", color: "#F00" },
							]

						}
						value={textColor}
						onChange={handleTextColor}
					/>


				</PanelBody> */}
				<PanelColorSettings
					title={__('Color Settings', 'text-box')}
					icon="admin-appearance"
					initialOpen
					disableCustomColors={false}
					colorSettings={[
						{
							value: backgroundColor,
							onChange: handleColorChange,
							label: __('Background Color', 'text-box'),
						},
						{
							value: textColor,
							onChange: handleTextColor,
							label: __('Text Color', 'text-box'),
						},
					]}
				>
					<ContrastChecker
						textColor={textColor}
						backgroundColor={backgroundColor}
					/>
				</PanelColorSettings>
			</InspectorControls>
			<BlockControls>
				<AlignmentToolbar value={alignment} onChange={handleChangeAlignment} />
			</BlockControls>
			<RichText
				{...useBlockProps({
					className: `text-box-align-${alignment}`,
					style: {
						backgroundColor,
						color: textColor,
					},
				})}
				onChange={handleChangeText}
				value={text}
				placeholder={__('Your Text', 'text-box')}
				tagName="h4"
				allowedFormats={[]}
			// style={{ textAlign: alignment }}
			/>
		</>
	);
}
