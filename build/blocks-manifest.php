<?php
// This file is generated. Do not modify it manually.
return array(
	'text-box-pro' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/text-box-pro',
		'version' => '0.1.0',
		'title' => 'Text Box Pro',
		'category' => 'text',
		'icon' => 'text-page',
		'description' => 'This is a text block pro guternberg block and you can do nothing with it.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'text' => array(
				'type' => 'string',
				'source' => 'html',
				'selector' => 'h4'
			),
			'alignment' => array(
				'type' => 'string',
				'default' => 'right'
			),
			'backgroundColor' => array(
				'type' => 'string'
			),
			'textColor' => array(
				'type' => 'string'
			)
		),
		'textdomain' => 'text-box-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
