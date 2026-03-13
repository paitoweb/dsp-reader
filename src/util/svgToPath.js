'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const { parse, stringify } = require('svgson')

async function svgson__default(svg) {
    // console.log('+++++++++++ E 1 +++++++++++', svg);
    let resp
    await parse(svg).then(json => {
        // console.log('+++++++++++ SVG PARSED A +++++++++++', json);
        // console.log('+++++++++++ SVG PARSED B +++++++++++', JSON.stringify(json, null, 2));
        // console.log('+++++++++++ SVG PARSED +++++++++++', stringify(json));
        // return stringify(json)
        resp = json
    })
    // console.log('+++++++++++ SVG PARSED C +++++++++++', resp);
    return resp
}


function _interopDefault(ex) {
    return (ex && (typeof ex === 'object') && 'default' in ex) ? ex['default'] : ex;
}

var svgson = require('svgson');
// var svgson__default = _interopDefault(svgson);
var toPath = _interopDefault(require('element-to-path'));

const elemToPath = node => {
    // console.log('+++++++++++ C +++++++++++', node);
    let o = Object.assign({}, node);

    if (/(rect|circle|ellipse|polygon|polyline|line|path)/.test(o.name)) {
        o.attributes = Object.assign({}, o.attributes, {
            d: toPath(o)
        });

        for (const attr in o.attributes) {
            // Remove geometry properties not used
            if (/^(x|y|x1|y1|x2|y2|points|width|height|cx|cy|rx|ry|r)$/.test(attr)) {
                delete o.attributes[attr];
            }
        }

        o.name = 'path';
    } else if (o.children && Array.isArray(o.children)) {
        o.children = o.children.map(elemToPath);
    }

    // console.log('+++++++++++ D +++++++++++', o);

    return o;
};

var pathThatSvg = (async svg => {
    // console.log('+++++++++++ B +++++++++++', svg);
    // const parsed = await svgson__default(svg);
    var parsed
    await svgson__default(svg)
        .then((json) => {
            // console.log('+++++++++++ E 0 +++++++++++', json);
            parsed = json
        })
    // console.log('+++++++++++ E +++++++++++', parsed);
    const convertedToPath = elemToPath(parsed);
    // console.log('+++++++++++ F +++++++++++', convertedToPath);
    // console.log('+++++++++++ svgson.stringify(convertedToPath) +++++++++++', svgson.stringify(convertedToPath));
    return svgson.stringify(convertedToPath);
    // return convertedToPath
});

async function pts(input) {
    // console.log('+++++++++++ A +++++++++++');
    const svg = Buffer.isBuffer(input) ? input.toString() : input;
    return await pathThatSvg(svg);
}

exports.default = pts;
exports.pathThatSvg = pts;
