/* eslint-disable require-atomic-updates */
const {
    Artboard,
    ImageFill,
    LinearGradient,
    RadialGradient,
    Rectangle,
    Polygon,
    Ellipse,
    Path,
    Text,
    Line,
    Color,
    BooleanGroup,
    Group,
    RepeatGrid,
    SymbolInstance,
} = window.require('scenegraph')
const _commands = window.require('commands')
const _utils = require('./utils')
const _storage = require('./storage')
module.exports = {
    convert(elem, originalInstanceName, commonFonts, usedFonts) {
        // ANCHOR =========> CONVERT
        let props

        props = this.getLiveCommonProps(elem)

        if (elem instanceof Artboard) {
            props = this.artboard(elem, props)
        } else if (elem instanceof Group) {
            props = this.group(elem, props)
        } else if (elem instanceof Rectangle) {
            props = this.rectangle(elem, props)
        } else if (elem instanceof Path) {
            props = this.vector(elem, props)
        } else if (elem instanceof Ellipse) {
            props = this.vector(elem, props)
        } else if (elem instanceof BooleanGroup) {
            props = this.vector(elem, props)
        } else if (elem instanceof Polygon) {
            props = this.vector(elem, props)
        } else if (elem instanceof Line) {
            props = this.line(elem, props)
        } else if (elem instanceof Text) {
            props = this.text(elem, props, commonFonts, usedFonts)
        } else if (elem instanceof RepeatGrid) {
            props = this.repeatGrid(elem, props)
        } else if (elem instanceof SymbolInstance) {
            props = this.symbolInstance(elem, props)
        }
        props = this.resumeBasicElementProps(elem, originalInstanceName, props)
        props = this.resumeLiveAnchorsProps(elem, props)

        return props
    },
    resumeBasicElementProps(elem, originalInstanceName, props) {
        let type = _utils.getBasicComponentType(elem)
        if (type !== '') {
            if (type === 'checkbox' || type === 'radio') {
                props.checked = false
            }
            // if (type === 'radio') {
            //     props.value = this.stripChar(
            //         _utils.getCleanName(_utils.getElementName(elem))
            //     )
            // }
            if (type === 'radiogroup' || type === 'select') {
                props.value = ''
            }
            if (
                type === 'checkbox' ||
                type === 'radio' ||
                type === 'radiogroup' ||
                type === 'select' ||
                type === 'textinput' ||
                type === 'slot' ||
                type === 'list' ||
                type === 'button' ||
                type === 'link'
            ) {
                props.name = originalInstanceName
            }
        }
        return props
    },
    artboard(element, props) {
        // ANCHOR =========> ARTBOARD
        props.layoutBase = 'anchor'
        props.wrap = 'wrap'
        props.scroll = 'auto'

        let color = 'transparent'
        if ('fillEnabled' in element && element.fillEnabled === true) {
            if (element.fill) {
                color = _utils.parseXdRgbaToCss(element.fill)
            } else {
                color = 'rgba(255, 255, 255, 0)'
            }
        }
        props.backgroundColor = color

        const coordinateProps = _utils.coordinateToStudio(element)
        Object.keys(coordinateProps).forEach((index) => {
            props[index] = coordinateProps[index]
        })
        // props = Object.assign({}, props, coordinateProps);
        props.width = _utils.parseNumberToPx(props.width)
        props.height = _utils.parseNumberToPx(props.height)

        return props
    },
    group(element, props) {
        // ANCHOR =========> GROUP
        props.layoutBase = 'anchor'
        props.wrap = 'wrap'
        props.scroll = 'unset'

        let color = 'transparent'
        props.backgroundColor = color

        // if (subType && (subType.toLowerCase() === 'checkbox' || subType.toLowerCase() === 'radio')) {
        //   props.checked = false;
        // }
        // if (subType && subType.toLowerCase() === 'radio') {
        //   props.value = _utils.stripChar(_utils.getCleanName(element.name)).toLowerCase();
        // }
        // if (subType && (subType.toLowerCase() === 'radiogroup' || subType.toLowerCase() === 'select')) {
        //   props.value = '';
        // }
        // if (subType && (subType.toLowerCase() === 'checkbox' || subType.toLowerCase() === 'radio' || subType.toLowerCase() === 'textinput' || subType.toLowerCase() === 'button')) {
        //   props.name = _utils.stripChar(_utils.getCleanName(element.name)).toLowerCase();
        // }

        const coordinateProps = _utils.coordinateToStudio(element)
        Object.keys(coordinateProps).forEach((index) => {
            props[index] = coordinateProps[index]
        })
        // props = Object.assign({}, props, coordinateProps);
        props.width = _utils.parseNumberToPx(props.width)
        props.height = _utils.parseNumberToPx(props.height)

        return props
    },
    rectangle(element, props) {
        // ANCHOR =========> RECTANGLE
        // console.log('--------------- FILL ---------------', JSON.stringify(element.fill));
        let color = 'transparent'
        if ('fillEnabled' in element && element.fillEnabled === true) {
            if (element.fill instanceof Color) {
                color = _utils.parseXdRgbaToCss(element.fill)
            } else if (element.fill instanceof ImageFill) {
                color = 'transparent'
            } else {
                color = 'rgba(255, 255, 255, 0)'
            }
        }
        const stroke = _utils.parseXdRgbaToCss(element.stroke)
        const strokeWidth = _utils.parseNumberToPx(element.strokeWidth)
        const borderStyle =
            element.strokeEnabled && element.strokeEnabled === true
                ? 'solid'
                : 'none'
        let shadowHorizontalSize = ''
        let shadowVerticalSize = ''
        let shadowBlur = ''
        let shadowSpred = ''
        let shadowColor = ''
        let displayShadow = false
        if (element.shadow && element.shadow.visible) {
            shadowHorizontalSize = `${element.shadow.x}px`
            shadowVerticalSize = `${element.shadow.y}px`
            shadowBlur = `${element.shadow.blur}px`
            shadowSpred = '1px'
            shadowColor = _utils.parseXdRgbaToCss(element.shadow.color)
            displayShadow = element.shadow.visible
        }
        let blurAmount = ''
        let blurBrightnessAmount = ''
        let blurFillOpacity = ''
        let blurIsBackgroundEffect = ''
        let displayBlur = false
        if (element.blur && element.blur.visible) {
            blurAmount = `${element.blur.blurAmount}px`
            blurBrightnessAmount = `${element.blur.brightnessAmount}%`
            blurFillOpacity = `${element.blur.fillOpacity}%`
            blurIsBackgroundEffect = element.blur.isBackgroundEffect
            displayBlur = element.blur.visible
            color = _utils.parseXdRgbaToCss({ r: 0, g: 0, b: 0, a: 0 })
        }
        const tag = _utils.getTagFromName(element.name)
        if (tag === 'children') {
            props.wrap = 'wrap'
            props.contentDirection = 'horizontal'
            props.contentHorizontalAlign = 'left'
            props.contentVerticalAlign = 'top'
        }

        props.backgroundColor = color
        // TODO posteriormente implementar uma forma do usuário selecionar entre outline ou border
        if (element.strokeEnabled && element.strokeEnabled === true) {
            if (element.strokeEndCaps && element.strokeEndCaps !== '') {
                props.strokeLinecap = element.strokeEndCaps
            }
            if (element.strokePosition === 'outside') {
                props.x -= parseFloat(strokeWidth)
                props.y -= parseFloat(strokeWidth)
            } else if (element.strokePosition === 'inside') {
                props.boxSizing = 'border-box'
            } else if (element.strokePosition === 'center') {
                props.x -= parseFloat(element.strokeWidth / 2)
                props.y -= parseFloat(element.strokeWidth / 2)
                props.width -= parseFloat(element.strokeWidth)
                props.height -= parseFloat(element.strokeWidth)
            }
        }
        props.width = _utils.parseNumberToPx(props.width)
        props.height = _utils.parseNumberToPx(props.height)
        props.borderBottomColor = stroke
        props.borderBottomStyle = borderStyle
        props.borderBottomWidth = strokeWidth
        props.borderLeftColor = stroke
        props.borderLeftStyle = borderStyle
        props.borderLeftWidth = strokeWidth
        props.borderRightColor = stroke
        props.borderRightStyle = borderStyle
        props.borderRightWidth = strokeWidth
        props.borderTopColor = stroke
        props.borderTopStyle = borderStyle
        props.borderTopWidth = strokeWidth
        props.borderTopLeftRadius = _utils.parseNumberToPx(
            element.cornerRadii.topLeft
        )
        props.borderTopRightRadius = _utils.parseNumberToPx(
            element.cornerRadii.topRight
        )
        props.borderBottomLeftRadius = _utils.parseNumberToPx(
            element.cornerRadii.bottomLeft
        )
        props.borderBottomRightRadius = _utils.parseNumberToPx(
            element.cornerRadii.bottomRight
        )
        props.shadowHorizontalSize = shadowHorizontalSize
        props.shadowVerticalSize = shadowVerticalSize
        props.shadowBlur = shadowBlur
        props.shadowSpred = shadowSpred
        props.shadowColor = shadowColor
        props.displayShadow = displayShadow
        props.blurAmount = blurAmount
        props.blurBrightnessAmount = blurBrightnessAmount
        props.blurFillOpacity = blurFillOpacity
        props.blurIsBackgroundEffect = blurIsBackgroundEffect
        props.displayBlur = displayBlur

        return props
    },
    vector(element, props) {
        // ANCHOR =========> VECTOR

        let color = 'transparent'
        if ('fillEnabled' in element && element.fillEnabled === true) {
            if (element.fill instanceof Color) {
                color = _utils.parseXdRgbaToCss(element.fill)
            } else if (element.fill instanceof ImageFill) {
                color = 'transparent'
            } else {
                color = 'rgba(255, 255, 255, 0)'
            }
        }
        const stroke = _utils.parseXdRgbaToCss(element.stroke)
        const strokeWidth = _utils.parseNumberToPx(element.strokeWidth)
        const borderStyle =
            element.strokeEnabled && element.strokeEnabled === true
                ? 'solid'
                : 'none'
        let shadowHorizontalSize = ''
        let shadowVerticalSize = ''
        let shadowBlur = ''
        let shadowSpred = ''
        let shadowColor = ''
        let displayShadow = false
        let shadowHorizontalGap = 0
        let shadowVerticalGap = 0
        if (element.shadow && element.shadow.visible) {
            shadowHorizontalSize = `${element.shadow.x}px`
            shadowVerticalSize = `${element.shadow.y}px`
            shadowBlur = `${element.shadow.blur}px`
            shadowSpred = '1px'
            shadowColor = _utils.parseXdRgbaToCss(element.shadow.color)
            displayShadow = element.shadow.visible
            shadowHorizontalGap = element.shadow.x + element.shadow.blur
            shadowVerticalGap = element.shadow.y + element.shadow.blur
        }
        let blurAmount = ''
        let blurBrightnessAmount = ''
        let blurFillOpacity = ''
        let blurIsBackgroundEffect = ''
        let displayBlur = false
        if (element.blur && element.blur.visible) {
            blurAmount = `${element.blur.blurAmount}px`
            blurBrightnessAmount = `${element.blur.brightnessAmount}%`
            blurFillOpacity = `${element.blur.fillOpacity}%`
            blurIsBackgroundEffect = element.blur.isBackgroundEffect
            displayBlur = element.blur.visible
        }

        let viewBoxWidth = props.width
        let viewBoxHeight = props.height

        if (element.strokeEnabled && element.strokeEnabled === true) {
            if (element.strokeEndCaps && element.strokeEndCaps !== '') {
                props.strokeLinecap = element.strokeEndCaps
            }
            if (element.strokePosition === 'outside') {
                props.x -= parseFloat(strokeWidth) * 1.5
                props.y -= parseFloat(strokeWidth) * 1.5
                viewBoxWidth =
                    props.width +
                    shadowHorizontalGap +
                    parseFloat(element.strokeWidth * 1.75) // apenas bordas impactam no tamanho -> ver exemplo sem borda azul
                viewBoxHeight =
                    props.height +
                    shadowVerticalGap +
                    parseFloat(element.strokeWidth * 1.75) // apenas bordas impactam no tamanho -> ver exemplo sem borda azul
                props.width += parseFloat(element.strokeWidth * 3.5) // cresce a partir do centro, folga pontiaguda
                props.height += parseFloat(element.strokeWidth * 3.5) // cresce a partir do centro, folga pontiaguda
                props.width += shadowHorizontalGap
                props.height += shadowVerticalGap
            } else if (element.strokePosition === 'inside') {
                props.boxSizing = 'border-box'
                viewBoxWidth =
                    props.width +
                    shadowHorizontalGap +
                    parseFloat(element.strokeWidth * 1.5)
                viewBoxHeight =
                    props.height +
                    shadowVerticalGap +
                    parseFloat(element.strokeWidth * 1.5)
                props.width += shadowHorizontalGap
                props.height += shadowVerticalGap
            } else if (element.strokePosition === 'center') {
                props.x -= parseFloat(strokeWidth)
                props.y -= parseFloat(strokeWidth)
                viewBoxWidth =
                    props.width +
                    shadowHorizontalGap +
                    parseFloat(element.strokeWidth * 1.5) // apenas bordas impactam no tamanho -> ver exemplo sem borda azul
                viewBoxHeight =
                    props.height +
                    shadowVerticalGap +
                    parseFloat(element.strokeWidth * 1.5) // apenas bordas impactam no tamanho -> ver exemplo sem borda azul
                props.width += parseFloat(element.strokeWidth * 2) // cresce a partir do centro, folga pontiaguda
                props.height += parseFloat(element.strokeWidth * 2) // cresce a partir do centro, folga pontiaguda
                props.width += shadowHorizontalGap
                props.height += shadowVerticalGap
            }
        }
        let viewBoxX = element.localBounds.x
        let viewBoxY = element.localBounds.y
        if (element.strokeEnabled && element.strokeEnabled === true) {
            viewBoxX =
                parseFloat(viewBoxX) - parseFloat(element.strokeWidth * 0.75)
            viewBoxY =
                parseFloat(viewBoxY) - parseFloat(element.strokeWidth * 0.75)
        }
        // props.backgroundColor = color; // TODO avaliar porque era necessário antes
        props.fill = color
        props.pathData = element.pathData
        props.viewBox = `${parseFloat(viewBoxX)} ${parseFloat(
            viewBoxY
        )} ${viewBoxWidth} ${viewBoxHeight}`
        props.width = _utils.parseNumberToPx(props.width)
        props.height = _utils.parseNumberToPx(props.height)
        props.stroke = stroke
        props.strokeStyle = borderStyle
        props.strokeWidth = strokeWidth
        props.shadowHorizontalSize = shadowHorizontalSize
        props.shadowVerticalSize = shadowVerticalSize
        props.shadowBlur = shadowBlur
        props.shadowSpred = shadowSpred
        props.shadowColor = shadowColor
        props.displayShadow = displayShadow
        props.blurAmount = blurAmount
        props.blurBrightnessAmount = blurBrightnessAmount
        props.blurFillOpacity = blurFillOpacity
        props.blurIsBackgroundEffect = blurIsBackgroundEffect
        props.displayBlur = displayBlur

        // console.log('--------------- PATH ---------------', element.cornerCount, element.cornerRadii, element.hasRoundedCorners);

        return props
    },
    line(element, props) {
        // ANCHOR =========> LINE
        let color = 'transparent'
        if ('fillEnabled' in element && element.fillEnabled === true) {
            if (element.fill) {
                color = _utils.parseXdRgbaToCss(element.fill)
            } else {
                color = 'rgba(255, 255, 255, 0)'
            }
        }
        const stroke = _utils.parseXdRgbaToCss(element.stroke)
        const strokeWidth = _utils.parseNumberToPx(element.strokeWidth)
        const borderStyle =
            element.strokeEnabled && element.strokeEnabled === true
                ? 'solid'
                : 'none'
        let shadowHorizontalSize = ''
        let shadowVerticalSize = ''
        let shadowBlur = ''
        let shadowSpred = ''
        let shadowColor = ''
        let displayShadow = false
        let shadowHorizontalGap = 0
        let shadowVerticalGap = 0
        if (element.shadow && element.shadow.visible) {
            shadowHorizontalSize = `${element.shadow.x}px`
            shadowVerticalSize = `${element.shadow.y}px`
            shadowBlur = `${element.shadow.blur}px`
            shadowSpred = '1px'
            shadowColor = _utils.parseXdRgbaToCss(element.shadow.color)
            displayShadow = element.shadow.visible
            shadowHorizontalGap = element.shadow.x + element.shadow.blur
            shadowVerticalGap = element.shadow.y + element.shadow.blur
        }
        let blurAmount = ''
        let blurBrightnessAmount = ''
        let blurFillOpacity = ''
        let blurIsBackgroundEffect = ''
        let displayBlur = false
        if (element.blur && element.blur.visible) {
            blurAmount = `${element.blur.blurAmount}px`
            blurBrightnessAmount = `${element.blur.brightnessAmount}%`
            blurFillOpacity = `${element.blur.fillOpacity}%`
            blurIsBackgroundEffect = element.blur.isBackgroundEffect
            displayBlur = element.blur.visible
        }

        props.width = parseFloat(element.globalDrawBounds.width)
        props.height = parseFloat(element.globalDrawBounds.height)

        let viewBoxWidth = props.width
        let viewBoxHeight = props.height

        let viewBoxX = element.localBounds.x
        let viewBoxY = element.localBounds.y
        viewBoxX =
            parseFloat(viewBoxX) -
            (element.globalBounds.x - element.globalDrawBounds.x)
        viewBoxY =
            parseFloat(viewBoxY) -
            (element.globalBounds.y - element.globalDrawBounds.y)

        props.x =
            parseFloat(props.x) -
            (element.globalBounds.x - element.globalDrawBounds.x)
        props.y =
            parseFloat(props.y) -
            (element.globalBounds.y - element.globalDrawBounds.y)

        if (element.strokeEndCaps && element.strokeEndCaps !== '') {
            props.strokeLinecap = element.strokeEndCaps
        }
        viewBoxWidth = props.width + shadowHorizontalGap
        viewBoxHeight = props.height + shadowVerticalGap
        props.width += shadowHorizontalGap
        props.height += shadowVerticalGap
        props.start = element.start
        props.end = element.end
        // props.backgroundColor = color; // TODO avaliar porque era necessário antes
        props.fill = color
        props.pathData = element.pathData
        props.viewBox = `${parseFloat(viewBoxX)} ${parseFloat(
            viewBoxY
        )} ${viewBoxWidth} ${viewBoxHeight}`
        props.width = _utils.parseNumberToPx(props.width)
        props.height = _utils.parseNumberToPx(props.height)
        props.stroke = stroke
        props.strokeStyle = borderStyle
        props.strokeWidth = strokeWidth
        props.shadowHorizontalSize = shadowHorizontalSize
        props.shadowVerticalSize = shadowVerticalSize
        props.shadowBlur = shadowBlur
        props.shadowSpred = shadowSpred
        props.shadowColor = shadowColor
        props.displayShadow = displayShadow
        props.blurAmount = blurAmount
        props.blurBrightnessAmount = blurBrightnessAmount
        props.blurFillOpacity = blurFillOpacity
        props.blurIsBackgroundEffect = blurIsBackgroundEffect
        props.displayBlur = displayBlur

        return props
    },
    text(element, props, commonFonts, usedFonts) {
        // ANCHOR =========> TEXT
        if (element.lineSpacing !== 0) {
            props.y -=
                (parseFloat(element.lineSpacing) -
                    parseFloat(element.charHeight)) /
                2
        }
        props.text = element.text
        props.backgroundColor = 'rgba(255, 255, 255, 0)'
        props.textAlign = element.textAlign
        if (element.lineSpacing > 0) {
            props.lineHeight = _utils.parseNumberToPx(element.lineSpacing)
        }
        const letterSpacing =
            (1 / 1000) * element.fontSize * element.charSpacing
        props.letterSpacing = _utils.parseNumberToPx(letterSpacing)

        let color = 'transparent'
        if ('fillEnabled' in element && element.fillEnabled === true) {
            if (element.fill instanceof Color) {
                color = _utils.parseXdRgbaToCss(element.fill)
            } else {
                color = 'rgba(255, 255, 255, 0)'
            }
        }
        let shadowHorizontalSize = ''
        let shadowVerticalSize = ''
        let shadowBlur = ''
        let shadowSpred = ''
        let shadowColor = ''
        let displayShadow = false
        if (element.shadow && element.shadow.visible) {
            shadowHorizontalSize = `${element.shadow.x}px`
            shadowVerticalSize = `${element.shadow.y}px`
            shadowBlur = `${element.shadow.blur}px`
            shadowSpred = '1px'
            shadowColor = _utils.parseXdRgbaToCss(element.shadow.color)
            displayShadow = element.shadow.visible
        }
        props.width = _utils.parseNumberToPx(props.width)
        props.height = _utils.parseNumberToPx(props.height)
        props.color = color
        if (
            'strokeEnabled' in element &&
            element.strokeEnabled === true &&
            element.stroke instanceof Color
        ) {
            props.textStrokeColor = _utils.parseXdRgbaToCss(element.stroke)
            props.textStrokeWidth = _utils.parseNumberToPx(element.strokeWidth)
        }
        props.textStrokeEnabled = element.strokeEnabled
        props.fontSize = _utils.parseNumberToPx(element.fontSize)
        props.fontStyle = element.fontStyle
        let embedFont = false
        if (usedFonts) {
            Object.keys(usedFonts).forEach((index) => {
                if (element.fontFamily === usedFonts[index].name) {
                    embedFont = true
                }
            })
        }
        let unusualFont = true
        Object.keys(commonFonts).forEach((index) => {
            if (commonFonts[index] === element.fontFamily) {
                unusualFont = false
            }
        })
        if (unusualFont && embedFont) {
            let fontInstanceName = `${_utils
                .stripChar(element.fontFamily)
                .toLowerCase()}_${_utils
                .stripChar(element.fontStyle)
                .toLowerCase()}`
            props.fontFamily = fontInstanceName
        } else {
            props.fontFamily = element.fontFamily
        }
        props.originalFontFamily = element.fontFamily
        props.underline = element.underline
        props.shadowHorizontalSize = shadowHorizontalSize
        props.shadowVerticalSize = shadowVerticalSize
        props.shadowBlur = shadowBlur
        props.shadowSpred = shadowSpred
        props.shadowColor = shadowColor
        props.displayShadow = displayShadow
        props.styleRanges = []
        if (element.styleRanges && element.styleRanges.length > 0) {
            Object.keys(element.styleRanges).forEach((index) => {
                const letterSpacingStyleRange =
                    (1 / 1000) *
                    element.styleRanges[index].fontSize *
                    element.styleRanges[index].charSpacing

                let fontFamilySR = element.styleRanges[index].fontFamily
                let embedFont = false
                if (usedFonts) {
                    Object.keys(usedFonts).forEach((index) => {
                        if (fontFamilySR === usedFonts[index].name) {
                            embedFont = true
                        }
                    })
                }
                let unusualFont = true
                Object.keys(commonFonts).forEach((index) => {
                    if (commonFonts[index] === fontFamilySR) {
                        unusualFont = false
                    }
                })
                if (unusualFont && embedFont) {
                    let fontInstanceName = `${_utils
                        .stripChar(fontFamilySR)
                        .toLowerCase()}_${_utils
                        .stripChar(element.styleRanges[index].fontStyle)
                        .toLowerCase()}`
                    fontFamilySR = fontInstanceName
                }

                props.styleRanges.push({
                    length: element.styleRanges[index].length,
                    color: _utils.parseXdRgbaToCss(
                        element.styleRanges[index].fill
                    ),
                    fontSize: _utils.parseNumberToPx(
                        element.styleRanges[index].fontSize
                    ),
                    fontStyle: element.styleRanges[index].fontStyle,
                    originalFontFamily: element.styleRanges[index].fontFamily,
                    fontFamily: fontFamilySR,
                    letterSpacing: letterSpacingStyleRange,
                    underline: element.styleRanges[index].underline,
                })
            })
        }
        if (element.clippedByArea && element.clippedByArea === true) {
            props.scroll = 'auto'
        } else {
            props.scroll = 'unset'
        }
        if (element.areaBox) {
            props.wrap = 'wrap'
        } else {
            props.wrap = 'pre'
        }
        return props
    },
    repeatGrid(element, props) {
        // ANCHOR =========> REPEAT GRID
        props.layoutBase = 'anchor'
        props.wrap = 'wrap'
        props.scroll = 'auto'

        let color = 'transparent'
        if ('fillEnabled' in element && element.fillEnabled === true) {
            if (element.fill instanceof Color) {
                color = _utils.parseXdRgbaToCss(element.fill)
            } else {
                color = 'rgba(255, 255, 255, 0)'
            }
        }
        props.gridRowGap = element.paddingY
        props.gridColumnGap = element.paddingY
        props.backgroundColor = color

        const coordinateProps = _utils.coordinateToStudio(element)
        Object.keys(coordinateProps).forEach((index) => {
            props[index] = coordinateProps[index]
        })
        // props = Object.assign({}, props, coordinateProps);
        props.width = _utils.parseNumberToPx(props.width)
        props.height = _utils.parseNumberToPx(props.height)

        return props
    },
    symbolInstance(element, props) {
        // ANCHOR =========> SYMBOL INSTANCE
        props.layoutBase = 'anchor'
        props.wrap = 'wrap'
        props.scroll = 'unset'

        let color = 'transparent'
        if ('fillEnabled' in element && element.fillEnabled === true) {
            if (element.fill instanceof Color) {
                color = _utils.parseXdRgbaToCss(element.fill)
            } else {
                color = 'rgba(255, 255, 255, 0)'
            }
        }

        props.backgroundColor = color

        const coordinateProps = _utils.coordinateToStudio(element)
        Object.keys(coordinateProps).forEach((index) => {
            props[index] = coordinateProps[index]
        })
        // props = Object.assign({}, props, coordinateProps);
        props.width = _utils.parseNumberToPx(props.width)
        props.height = _utils.parseNumberToPx(props.height)

        return props
    },
    getLiveCommonProps(element) {
        // ANCHOR =========> getLiveCommonProps
        let props = {}
        props.guid = element.guid

        const marginTop = 0
        const marginRight = 0
        const marginBottom = 0
        const marginLeft = 0

        if (element.parent) {
            props.x = parseFloat(
                element.globalBounds.x - element.parent.globalBounds.x
            )
            props.y = parseFloat(
                element.globalBounds.y - element.parent.globalBounds.y
            )
        } else {
            props.x = parseFloat(0)
            props.y = parseFloat(0)
        }
        props.position = 'absolute'
        props.boxSizing = 'content-box'
        props.visible = element.visible
        props.fixedWidth = true
        props.fixedHeight = true
        props.fixedLeft = true
        props.fixedTop = true
        props.fixedRight = false
        props.fixedBottom = false
        props.width = parseFloat(element.globalBounds.width)
        props.height = parseFloat(element.globalBounds.height)
        if (element.rotation) {
            props.rotation = parseFloat(element.rotation).toFixed(2)
        } else {
            props.rotation = '0.00'
        }
        let fileName = ''
        if (element.fileName && element.fileName !== '') {
            fileName = element.fileName
        }
        let filePath = ''
        if (element.filePath && element.filePath !== '') {
            filePath = element.filePath
        }
        if (fileName && fileName !== '') {
            props.fileName = fileName
            props.filePath = filePath
            props.backgroundImage = fileName
            props.backgroundImageWidth = _utils.parseNumberToPx(
                parseFloat(element.globalBounds.width)
            )
            props.backgroundImageHeight = _utils.parseNumberToPx(
                parseFloat(element.globalBounds.height)
            )
        }
        props.opacity = element.opacity
        // props.cursor = (parentSubType && parentSubType.toLowerCase() === 'button') ? 'pointer' : 'default'; TODO resolver com o parent
        props.marginTop = _utils.parseNumberToPx(marginTop)
        props.marginRight = _utils.parseNumberToPx(marginRight)
        props.marginBottom = _utils.parseNumberToPx(marginBottom)
        props.marginLeft = _utils.parseNumberToPx(marginLeft)
        props.paddingTop = _utils.parseNumberToPx(0)
        props.paddingRight = _utils.parseNumberToPx(0)
        props.paddingBottom = _utils.parseNumberToPx(0)
        props.paddingLeft = _utils.parseNumberToPx(0)

        return props
    },
    resumeLiveAnchorsProps(element, props) {
        // ANCHOR =========> resumeLiveAnchorsProps
        if (element instanceof Artboard) {
            props.widthPercent = `${100.0}%`
            props.heightPercent = `${100.0}%`
            props.left = `${0.0}px`
            props.right = `${0.0}px`
            // }
            // if (componentPositionRule.contentVerticalAlign === 'top') {
            props.top = `${0.0}px`
            // } else if (componentPositionRule.contentVerticalAlign === 'bottom') {
            // const height = this.getComponentProp(component.props, 'height');
            props.bottom = `${0.0}px`
        } else {
            const left = parseFloat(props.x)
            const right = parseFloat(
                parseFloat(element.parent.globalBounds.width) -
                    (parseFloat(props.x) +
                        parseFloat(_utils.parsePxToNumber(props.width).value))
            )
            const top = parseFloat(props.y)
            const bottom = parseFloat(
                parseFloat(element.parent.globalBounds.height) -
                    (parseFloat(props.y) +
                        parseFloat(_utils.parsePxToNumber(props.height).value))
            )
            const widthPercent =
                (_utils.parsePxToNumber(props.width).value * 100) /
                parseFloat(element.parent.globalBounds.width)
            const heightPercent =
                (_utils.parsePxToNumber(props.height).value * 100) /
                parseFloat(element.parent.globalBounds.height)
            props.widthPercent = `${parseFloat(widthPercent).toFixed(2)}%`
            props.heightPercent = `${parseFloat(heightPercent).toFixed(2)}%`
            props.left = `${parseFloat(left).toFixed(2)}px`
            props.right = `${parseFloat(right).toFixed(2)}px`
            props.top = `${parseFloat(top).toFixed(2)}px`
            props.bottom = `${parseFloat(bottom).toFixed(2)}px`
        }
        // const componentPositionRule = this.resumeComponentPositionRule(component);
        // // console.log('--------------- COMP POS RULE ---------------', component.name, component.props.x, component.props.y, component.props.gaps);
        // // console.log('--------------- COMP POS RULE ---------------', component.name, componentPositionRule);
        // Object.keys(component.children).forEach((index) => {
        //   if (!component.children[index].containerElement) {
        //     const totalWidth = parseFloat(element.globalBounds.width);
        //     const totalHeight = parseFloat(element.globalBounds.height);
        //     const width = this.parsePxToNumber(component.children[index].props.width).value;
        //     const height = this.parsePxToNumber(component.children[index].props.height).value;
        //     // console.log('--------------- TESTET ---------------', component.children[index].name, component.children[index].props.x, component.children[index].props.y, component.children[index].props.gaps);
        //     // console.log('--------------- TESTET ---------------', component.children[index].name, component.children[index].props.x, component.children[index].props.xd);
        //     let left = parseFloat(component.children[index].props.x);
        //     // left = parseFloat(left - component.props.gaps.left);
        //     let right = parseFloat(totalWidth - (parseFloat(component.children[index].props.x) + parseFloat(width)));
        //     // right = parseFloat(right - component.props.gaps.right);
        //     let top = parseFloat(component.children[index].props.y);
        //     // top = parseFloat(top - component.props.gaps.top);
        //     let bottom = parseFloat(totalHeight - (parseFloat(component.children[index].props.y) + parseFloat(height)));
        //     // bottom = parseFloat(bottom - component.props.gaps.bottom);
        //     const widthPercent = (width * 100) / totalWidth;
        //     const heightPercent = (height * 100) / totalHeight;
        //     // console.log('--------------- CMP POS RULE - ANCHORS - BEFORE BORDER ---------------', component.children[index].name, JSON.stringify(component.children[index].props.y), top, right, bottom, left, widthPercent, heightPercent);
        //     if (componentPositionRule && componentPositionRule.border) {
        //       // TODO Validar se precisa ainda com a nova forma de verificar dimensoes e posicoes Global e GlobalDraw
        //       if (componentPositionRule.border.left) {
        //         left -= parseFloat(componentPositionRule.border.left.width);
        //       }
        //       if (componentPositionRule.border.top) {
        //         top -= parseFloat(componentPositionRule.border.top.width);
        //       }
        //       if (componentPositionRule.border.right) {
        //         right -= parseFloat(componentPositionRule.border.right.width);
        //       }
        //       if (componentPositionRule.border.bottom) {
        //         bottom -= parseFloat(componentPositionRule.border.bottom.width);
        //       }
        //     }
        //     // console.log('--------------- CMP POS RULE - ANCHORS - AFTER BORDER ---------------', top, right, bottom, left);
        //     component.children[index].props.widthPercent = `${parseFloat(widthPercent).toFixed(2)}%`;
        //     component.children[index].props.heightPercent = `${parseFloat(heightPercent).toFixed(2)}%`;
        //     component.children[index].props.left = `${parseFloat(left).toFixed(2)}px`;
        //     component.children[index].props.right = `${parseFloat(right).toFixed(2)}px`;
        //     component.children[index].props.top = `${parseFloat(top).toFixed(2)}px`;
        //     component.children[index].props.bottom = `${parseFloat(bottom).toFixed(2)}px`;
        //   }
        // });

        return props
    },
    /**
     * Retorna as constraints do painel responsivo de um elemento SceneNode
     * @param {SceneNode} node
     */
    getResponsiveResize: async function(node) {
        // ANCHOR getResponsiveResize
        const delta = 50 // Could be any positive integer

        let fixedWidth = true
        let fixedHeight = true
        let fixedTop = false
        let fixedRight = false
        let fixedBottom = false
        let fixedLeft = false

        const parent = node.parent

        if (parent != null) {
            const previousBounds = node.globalBounds

            let xa = previousBounds.x
            let xb = previousBounds.x + previousBounds.width
            let ya = previousBounds.y
            let yb = previousBounds.y + previousBounds.height

            let previousParentWidth = parent.globalBounds.width
            let previousParentHeight = parent.globalBounds.height
            let wgap = 0
            let hgap = 0
            let xgap = 0
            let ygap = 0

            console.log(
                '--------------- RESIZE PARENT:W + ---------------',
                `${node.name} | `,
                `${parent.globalBounds.width} + ${delta} = ${parent.globalBounds
                    .width + delta}`
            )
            console.log(
                '--------------- RESIZE PARENT:H + ---------------',
                `${node.name} | `,
                `${parent.globalBounds.height} + ${delta} = ${parent
                    .globalBounds.height + delta}`
            )

            await parent.resize(
                parent.globalBounds.width + delta,
                parent.globalBounds.height + delta
            )

            wgap = parent.globalBounds.width - previousParentWidth
            hgap = parent.globalBounds.height - previousParentHeight

            console.log(
                '--------------- AFTER RESIZE:W + ---------------',
                parent.globalBounds.width
            )
            console.log(
                '--------------- AFTER RESIZE:H + ---------------',
                parent.globalBounds.height
            )

            const newBounds = node.globalBounds

            // console.log('--------------- xa ---------------', xa, newBounds.x)
            // console.log(
            //     '--------------- xb ---------------',
            //     xb,
            //     newBounds.x + newBounds.width
            // )
            // console.log('--------------- ya ---------------', ya, newBounds.y)
            // console.log(
            //     '--------------- yb ---------------',
            //     yb,
            //     newBounds.y + newBounds.height
            // )

            console.log(
                '--------------- RESIZE PARENT:W - ---------------',
                `${node.name} | `,
                `${parent.globalBounds.width} - ${wgap} = ${parent.globalBounds
                    .width - wgap}`
            )
            console.log(
                '--------------- RESIZE PARENT:H - ---------------',
                `${node.name} | `,
                `${parent.globalBounds.height} - ${hgap} = ${parent.globalBounds
                    .height - hgap}`
            )
            console.log('--------------- RESIZE GAP:W ---------------', wgap)
            console.log('--------------- RESIZE GAP:H ---------------', hgap)

            await parent.resize(
                parent.globalBounds.width - wgap,
                parent.globalBounds.height - hgap
            )

            console.log(
                '--------------- AFTER RESIZE:W - ---------------',
                parent.globalBounds.width
            )
            console.log(
                '--------------- AFTER RESIZE:H - ---------------',
                parent.globalBounds.height
            )

            if (xa === newBounds.x) {
                fixedLeft = true
            }
            if (newBounds.x + newBounds.width === xb + delta) {
                fixedRight = true
            }

            if (ya === newBounds.y) {
                fixedTop = true
            }
            if (newBounds.y + newBounds.height === yb + delta) {
                fixedBottom = true
            }

            if (fixedLeft === true && fixedRight === true) {
                fixedWidth = false
            }
            if (fixedTop === true && fixedBottom === true) {
                fixedHeight = false
            }

            xgap = node.globalBounds.x - xa
            ygap = node.globalBounds.y - ya

            console.log('--------------- RESIZE GAP:X ---------------', xgap)
            console.log('--------------- RESIZE GAP:Y ---------------', ygap)

            await parent.moveInParentCoordinates(xgap * -1, ygap * -1)

            // if (
            //     fixedTop === true &&
            //     fixedRight === true &&
            //     fixedBottom === true &&
            //     fixedLeft === true
            // ) {
            //     await parent.moveInParentCoordinates(0, 0)
            // } else if (
            //     fixedTop === true &&
            //     fixedLeft === true &&
            //     fixedRight === true
            // ) {
            //     await parent.moveInParentCoordinates(0, delta / 2)
            // } else if (
            //     fixedBottom === true &&
            //     fixedLeft === true &&
            //     fixedRight === true
            // ) {
            //     await parent.moveInParentCoordinates(0, (delta / 2) * -1)
            // } else if (
            //     fixedTop === true &&
            //     fixedLeft === true &&
            //     fixedBottom === true
            // ) {
            //     await parent.moveInParentCoordinates(delta / 2, 0)
            // } else if (
            //     fixedTop === true &&
            //     fixedRight === true &&
            //     fixedBottom === true
            // ) {
            //     await parent.moveInParentCoordinates((delta / 2) * -1, 0)
            // } else if (fixedTop === true && fixedLeft === true) {
            //     await parent.moveInParentCoordinates(delta / 2, delta / 2)
            // } else if (fixedTop === true && fixedRight === true) {
            //     await parent.moveInParentCoordinates(
            //         (delta / 2) * -1,
            //         delta / 2
            //     )
            // } else if (fixedBottom === true && fixedRight === true) {
            //     await parent.moveInParentCoordinates(
            //         (delta / 2) * -1,
            //         (delta / 2) * -1
            //     )
            // } else if (fixedBottom === true && fixedLeft === true) {
            //     await parent.moveInParentCoordinates(
            //         delta / 2,
            //         (delta / 2) * -1
            //     )
            // }
        }

        return {
            fixedWidth: fixedWidth,
            fixedHeight: fixedHeight,
            fixedTop: fixedTop,
            fixedRight: fixedRight,
            fixedBottom: fixedBottom,
            fixedLeft: fixedLeft,
        }
    },
    // getResponsiveResize: async function(node) {
    //     // ANCHOR getResponsiveResize
    //     const delta = 50 // Could be any positive integer

    //     let fixedWidth = true
    //     let fixedHeight = true
    //     let fixedTop = false
    //     let fixedRight = false
    //     let fixedBottom = false
    //     let fixedLeft = false

    //     const parent = node.parent

    //     if (parent != null) {
    //         const previousBounds = node.boundsInParent

    //         let xa = previousBounds.x
    //         let xb = previousBounds.x + previousBounds.width
    //         let ya = previousBounds.y
    //         let yb = previousBounds.y + previousBounds.height

    //         await parent.resize(
    //             parent.boundsInParent.width + delta,
    //             parent.boundsInParent.height + delta
    //         )

    //         const newBounds = node.boundsInParent

    //         // console.log('--------------- xa ---------------', xa, newBounds.x)
    //         // console.log(
    //         //     '--------------- xb ---------------',
    //         //     xb,
    //         //     newBounds.x + newBounds.width
    //         // )
    //         // console.log('--------------- ya ---------------', ya, newBounds.y)
    //         // console.log(
    //         //     '--------------- yb ---------------',
    //         //     yb,
    //         //     newBounds.y + newBounds.height
    //         // )

    //         await parent.resize(
    //             parent.boundsInParent.width - delta,
    //             parent.boundsInParent.height - delta
    //         )

    //         if (xa === newBounds.x) {
    //             fixedLeft = true
    //         }
    //         if (newBounds.x + newBounds.width === xb + delta) {
    //             fixedRight = true
    //         }

    //         if (ya === newBounds.y) {
    //             fixedTop = true
    //         }
    //         if (newBounds.y + newBounds.height === yb + delta) {
    //             fixedBottom = true
    //         }

    //         if (fixedLeft === true && fixedRight === true) {
    //             fixedWidth = false
    //         }
    //         if (fixedTop === true && fixedBottom === true) {
    //             fixedHeight = false
    //         }

    //         if (
    //             fixedTop === true &&
    //             fixedRight === true &&
    //             fixedBottom === true &&
    //             fixedLeft === true
    //         ) {
    //             await parent.moveInParentCoordinates(0, 0)
    //         } else if (
    //             fixedTop === true &&
    //             fixedLeft === true &&
    //             fixedRight === true
    //         ) {
    //             await parent.moveInParentCoordinates(0, delta / 2)
    //         } else if (
    //             fixedBottom === true &&
    //             fixedLeft === true &&
    //             fixedRight === true
    //         ) {
    //             await parent.moveInParentCoordinates(0, (delta / 2) * -1)
    //         } else if (
    //             fixedTop === true &&
    //             fixedLeft === true &&
    //             fixedBottom === true
    //         ) {
    //             await parent.moveInParentCoordinates(delta / 2, 0)
    //         } else if (
    //             fixedTop === true &&
    //             fixedRight === true &&
    //             fixedBottom === true
    //         ) {
    //             await parent.moveInParentCoordinates((delta / 2) * -1, 0)
    //         } else if (fixedTop === true && fixedLeft === true) {
    //             await parent.moveInParentCoordinates(delta / 2, delta / 2)
    //         } else if (fixedTop === true && fixedRight === true) {
    //             await parent.moveInParentCoordinates(
    //                 (delta / 2) * -1,
    //                 delta / 2
    //             )
    //         } else if (fixedBottom === true && fixedRight === true) {
    //             await parent.moveInParentCoordinates(
    //                 (delta / 2) * -1,
    //                 (delta / 2) * -1
    //             )
    //         } else if (fixedBottom === true && fixedLeft === true) {
    //             await parent.moveInParentCoordinates(
    //                 delta / 2,
    //                 (delta / 2) * -1
    //             )
    //         }
    //     }

    //     return {
    //         fixedWidth: fixedWidth,
    //         fixedHeight: fixedHeight,
    //         fixedTop: fixedTop,
    //         fixedRight: fixedRight,
    //         fixedBottom: fixedBottom,
    //         fixedLeft: fixedLeft,
    //     }
    // },
    xdElementToObject: async function(
        rootNode,
        selection,
        commonFonts,
        usedFonts,
        element,
        layerOrderPath,
        layerOrder,
        parent,
        assetsList,
        duplicated,
        edits,
        binds,
        aligns
    ) {
        // ANCHOR =========> xdElementToObject
        // console.log(
        //     '--------------- ELE ---------------',
        //     element.name,
        //     element.guid,
        //     element
        // )
        if (!element) {
            element = selection.itemsIncludingLocked[0]
        }

        let elementObject
        let type = _utils.getElementType(element, true)
        let childrenOrder = {}
        let childrenCount = 0

        if (!layerOrder) {
            layerOrder = 0
        }

        let elementName = _utils.getElementName(element)

        // console.log(
        //     '--------------- elem.triggeredInteractions ---------------',
        //     element.name,
        //     element.guid,
        //     element.triggeredInteractions
        // )

        // let aligns = this.getResponsiveResize(element)
        // let aligns = this.getResponsiveResize(element)
        if (!aligns) {
            aligns = {}
            aligns[element.guid] = _utils._DEFAULT_ALIGN
        }

        let resp = {
            name: elementName,
            instanceName: _utils.getInstanceName(element),
            type: type,
            guid: element.guid,
            layerOrder: layerOrder,
            children: [],
            aligns: aligns[element.guid] ? aligns[element.guid] : null, // TODO analisar colocar um align default caso não encontre
        }
        if (layerOrderPath && layerOrderPath !== '') {
            resp.layerOrderPath = `${layerOrderPath}-${layerOrder}`
        } else {
            resp.layerOrderPath = `${layerOrder}`
        }
        if (!assetsList) {
            assetsList = []
        }
        if (!edits) {
            edits = {}
        }
        if (!binds) {
            binds = {}
        }
        let assets = []
        let children = []
        let fakeGroup
        if (!duplicated) {
            duplicated = false
        }

        await this.extractElementAttributes(
            selection,
            element,
            type,
            parent,
            assetsList,
            commonFonts,
            usedFonts
        )
            .then((respElem) => {
                if (!parent && respElem.element.visible === false) {
                    respElem.element.visible = true
                }

                resp = Object.assign(resp, respElem.element)
                assets = assets.concat(respElem.assets)
                edits = Object.assign(edits, respElem.edits)
                binds = Object.assign(binds, respElem.binds)
                assetsList = assetsList.concat(assets)

                if (
                    type === 'RepeatGrid' ||
                    type === 'SymbolInstance' ||
                    element.mask
                ) {
                    const currentSelecion = selection.items
                    selection.items = [element]

                    let childrenLength = element.children.length
                    // console.log(
                    //     '--------------- VERIFY A ---------------',
                    //     type,
                    //     childrenLength
                    // )
                    // console.log(
                    //     '--------------- NUM ROWS ---------------',
                    //     element.numRows
                    // )
                    // console.log(
                    //     '--------------- element.children.at(0) ---------------',
                    //     element.children.at(0)
                    // )
                    // console.log(
                    //     '--------------- element.children.at(0).children.at(0) ---------------',
                    //     element.children.at(0).children.at(0)
                    // )

                    if (type === 'SymbolInstance') {
                        let firstChildGuid = element.children.at(0).guid
                        // console.log(
                        //     '--------------- FIRST CHILD GUID | FIRST CHILD NAME | CHILDREN LENGTH - ANTES DO UNGROUP ---------------',
                        //     firstChildGuid,
                        //     ' | ',
                        //     element.children.at(0).name,
                        //     ' | ',
                        //     childrenLength
                        // )
                        // console.log(
                        //     '--------------- SEL - ANTES DO UNGROUP ---------------',
                        //     selection.items
                        // )
                        _commands.ungroup()
                        // console.log(
                        //     '--------------- SEL - DESAGRUPADO E ANTES DO GROUP ---------------',
                        //     selection.items
                        // )
                        // console.log(
                        //     '--------------- FIRST CHILD GUID | FIRST CHILD NAME | CHILDREN LENGTH - DEPOIS DO UNGROUP ---------------',
                        //     selection.items[0].guid,
                        //     ' | ',
                        //     selection.items[0].name,
                        //     ' | ',
                        //     selection.items.length
                        // )
                        if (selection.items.length < childrenLength) {
                            _commands.ungroup()
                        } else if (selection.items[0].guid !== firstChildGuid) {
                            _commands.ungroup()
                        }
                        _commands.group()
                        // console.log(
                        //     '--------------- SEL - DEPOIS DO GROUP ---------------',
                        //     selection.items
                        // )
                        // console.log(
                        //     '--------------- SEL - DEPOIS DO GROUP - CHILDREN[0] ---------------',
                        //     selection.items[0].children.at(0)
                        // )
                        // if (selection.items[0].children.at(1)) {
                        //     console.log(
                        //         '--------------- SEL - DEPOIS DO GROUP - CHILDREN[1] ---------------',
                        //         selection.items[0].children.at(1)
                        //     )
                        // }
                        fakeGroup = selection.itemsIncludingLocked[0]
                    } else if (type === 'RepeatGrid') {
                        // console.log(
                        //     '--------------- SEL - ANTES DO UNGROUP ---------------',
                        //     selection.items
                        // )
                        _commands.ungroup()
                        // console.log(
                        //     '--------------- SEL - DESAGRUPADO E ANTES DO GROUP ---------------',
                        //     selection.items
                        // )
                        _commands.group()
                        // console.log(
                        //     '--------------- SEL - DEPOIS DO GROUP ---------------',
                        //     selection.items
                        // )
                        // console.log(
                        //     '--------------- SEL - DEPOIS DO GROUP - CHILDREN[0] ---------------',
                        //     selection.items[0].children.at(0)
                        // )
                        // if (selection.items[0].children.at(1)) {
                        //     console.log(
                        //         '--------------- SEL - DEPOIS DO GROUP - CHILDREN[1] ---------------',
                        //         selection.items[0].children.at(1)
                        //     )
                        // }
                        // Mapear cada configuração de elementos após o ungroup para cada configuração de childrens do repeatgrid
                        fakeGroup = selection.itemsIncludingLocked[0]
                    } else if (element.mask) {
                        _commands.ungroup()
                        _commands.group()
                        fakeGroup = selection.itemsIncludingLocked[0]
                    }
                    // console.log(
                    //     '--------------- fakeGroup ---------------',
                    //     fakeGroup
                    // )
                    // console.log(
                    //     '--------------- fakeGroup.children.at(0) ---------------',
                    //     fakeGroup.children.at(0)
                    // )
                    // console.log(
                    //     '--------------- RG - SEL ---------------',
                    //     selection.items
                    // )

                    fakeGroup.locked = false

                    fakeGroup.children.forEach((node) => {
                        node.locked = false
                    })

                    selection.items = currentSelecion

                    if (fakeGroup.children && fakeGroup.children.length > 0) {
                        fakeGroup.children.forEach((node) => {
                            let markedForRemove = false
                            if (
                                node.pluginData &&
                                node.pluginData !== '' &&
                                JSON.parse(node.pluginData).markedForRemove &&
                                JSON.parse(node.pluginData).markedForRemove ===
                                    true
                            ) {
                                markedForRemove = true
                            }
                            if (!markedForRemove) {
                                childrenOrder[node.guid] = childrenCount
                                childrenCount++
                                children.push(node)
                            }
                            // console.log(
                            //     '--------------- NODE - NAME ---------------',
                            //     node.name
                            // )
                            // console.log(
                            //     '--------------- NODE - GUID ---------------',
                            //     node.guid
                            // )
                            // console.log(
                            //     '--------------- NODE - CHILDREN ---------------',
                            //     node.children
                            // )
                            // console.log(
                            //     '--------------- NODE ---------------',
                            //     node
                            // )
                        })
                    } else {
                        elementObject = {
                            element: resp,
                            assets: assets,
                            edits: edits,
                            binds: binds,
                        }
                    }
                } else {
                    if (element.children && element.children.length > 0) {
                        element.children.forEach((node) => {
                            let markedForRemove = false
                            if (
                                node.pluginData &&
                                node.pluginData !== '' &&
                                JSON.parse(node.pluginData).markedForRemove &&
                                JSON.parse(node.pluginData).markedForRemove ===
                                    true
                            ) {
                                markedForRemove = true
                            }
                            if (!markedForRemove) {
                                childrenOrder[node.guid] = childrenCount
                                childrenCount++
                                children.push(node)
                            }
                        })
                    } else {
                        elementObject = {
                            element: resp,
                            assets: assets,
                            edits: edits,
                            binds: binds,
                        }
                    }
                }
            })
            .catch((error) => {
                console.log(error)
                throw new Error(error)
            })
        if (!elementObject) {
            let childrenCopy = [...children]
            // NOTE bloco temporariamente desabilitato até voltar a tratar da questão da responsividade baseada na responsividade do XD
            // await _utils.executeAsyncWithChildrenAllTask(
            //     childrenCopy,
            //     async (child) => {
            //         let alignSpecs = await this.getResponsiveResize(child)
            //         aligns[child.guid] = alignSpecs
            //     }
            // )
            await this.doExtract(
                rootNode,
                selection,
                children,
                resp.layerOrderPath,
                childrenOrder,
                element,
                assetsList,
                duplicated,
                edits,
                binds,
                commonFonts,
                usedFonts,
                aligns
            )
                .then((childrenElems) => {
                    resp.children = childrenElems.elements
                    assets = assets.concat(childrenElems.assets)
                    edits = Object.assign(edits, childrenElems.edits)
                    binds = Object.assign(binds, childrenElems.binds)
                    elementObject = {
                        element: resp,
                        assets: assets,
                        edits: edits,
                        binds: binds,
                    }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
        }

        if (fakeGroup) {
            fakeGroup.removeFromParent()
        }

        // console.log('--------------- RETORNOU AQUI ---------------', elementObject)
        if (elementObject) {
            return elementObject
        } else {
            throw new Error('Error on convertion.')
        }
    },
    extract: async function(
        rootNode,
        selection,
        node,
        layerOrderPath,
        childrenOrder,
        parent,
        assetsList,
        duplicated,
        edits,
        binds,
        commonFonts,
        usedFonts,
        aligns
    ) {
        // console.log('--------------- EXTRACT ---------------', node.name, node)
        let elementObject
        let item = {}

        // let aligns = this.getResponsiveResize(node)

        node.name = node.name.trim()

        item.name = _utils.getElementName(node)
        item.instanceName = _utils.getInstanceName(node)
        item.layerOrder = childrenOrder[node.guid]
        item.layerOrderPath = `${layerOrderPath}-${item.layerOrder}`
        item.aligns = aligns[node.guid] ? aligns[node.guid] : null // TODO analisar colocar um align default caso não encontre
        item.guid = node.guid
        item.type = _utils.getElementType(node, true)
        item.locked = node.locked
        item.visible = node.visible
        // item.rotation = Math.floor(node.rotation)
        item.rotation = node.rotation //TODO avaliar a retirada do Math.floor
        const visible = node.visible
        node.visible = true
        const locked = node.locked
        node.locked = false
        let selectedNode
        let currentSelecion
        if (parseFloat(node.rotation) !== 0) {
            //TODO avaliar a retirada do Math.floor

            selectedNode = node

            selectedNode.rotateAround(
                selectedNode.rotation * -1,
                selectedNode.localCenterPoint
            )
            selectedNode.rotateAround(
                selectedNode.rotation * -1,
                selectedNode.localCenterPoint
            )
        } else {
            selectedNode = node
        }

        if (
            item.type === 'Group' ||
            item.type === 'RepeatGrid' ||
            item.type === 'SymbolInstance'
        ) {
            await this.xdElementToObject(
                rootNode,
                selection,
                commonFonts,
                usedFonts,
                selectedNode,
                layerOrderPath,
                childrenOrder[node.guid],
                parent,
                assetsList,
                duplicated,
                edits,
                binds,
                aligns
            )
                .then((elem) => {
                    elem.element.rotation = item.rotation
                    elem.element.visible = item.visible
                    elem.element.locked = item.locked
                    elementObject = {
                        element: elem.element,
                        assets: elem.assets,
                        edits: edits,
                        binds: binds,
                    }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
        } else {
            await this.extractElementAttributes(
                selection,
                selectedNode,
                item.type,
                parent,
                assetsList,
                commonFonts,
                usedFonts
            )
                .then((elem) => {
                    elem.element.rotation = item.rotation
                    elem.element.visible = item.visible
                    elem.element.locked = item.locked
                    item = Object.assign(item, elem.element)
                    elementObject = {
                        element: item,
                        assets: elem.assets,
                        edits: edits,
                        binds: binds,
                    }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
        }

        if (parseFloat(item.rotation) !== 0) {
            selection.items = currentSelecion
        }
        node.visible = visible
        if (duplicated) {
            node.locked = locked
        }

        return elementObject
    },
    doExtract: async function(
        rootNode,
        selection,
        children,
        layerOrderPath,
        childrenOrder,
        parent,
        assetsList,
        duplicated,
        edits,
        binds,
        commonFonts,
        usedFonts,
        aligns
    ) {
        // console.log(
        //     '--------------- DO EXTRACT ---------------',
        //     children[0],
        //     aligns
        // )
        let assets = []
        let childrenElems = []
        await this.extract(
            rootNode,
            selection,
            children[0],
            layerOrderPath,
            childrenOrder,
            parent,
            assetsList,
            duplicated,
            edits,
            binds,
            commonFonts,
            usedFonts,
            aligns
        )
            .then((extractResp) => {
                childrenElems.push(extractResp.element)
                assets = assets.concat(extractResp.assets)
                assetsList = assetsList.concat(assets)
                edits = Object.assign(edits, extractResp.edits)
                binds = Object.assign(binds, extractResp.binds)
                children.splice(0, 1)
            })
            .catch((error) => {
                console.log(error)
                throw new Error(error)
            })
        if (children.length > 0) {
            await this.doExtract(
                rootNode,
                selection,
                children,
                layerOrderPath,
                childrenOrder,
                parent,
                assetsList,
                duplicated,
                edits,
                binds,
                commonFonts,
                usedFonts,
                aligns
            )
                .then((extractedChildren) => {
                    childrenElems = childrenElems.concat(
                        extractedChildren.elements
                    )
                    assets = assets.concat(extractedChildren.assets)
                    edits = Object.assign(edits, extractedChildren.edits)
                    binds = Object.assign(binds, extractedChildren.binds)
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
        }

        return {
            elements: childrenElems,
            assets: assets,
            edits: edits,
            binds: binds,
        }
    },
    extractElementAttributes: async function(
        selection,
        node,
        type,
        parent,
        assetsList,
        commonFonts,
        usedFonts
    ) {
        // ANCHOR extractElementAttributes
        // console.log(
        //     '--------------- extractElementAttributes ---------------',
        //     node,
        //     node.name
        // )

        let elementObject

        let resp = {}

        if (!parent) {
            resp.main = true
        }

        // TODO Implementar uma função que verifique que um elemento não possui exibição alguma,
        // ou seja, nao tem fillEnabled e nem strokeEnabled. Avaliar se shadowEnabled é necessário
        // checar. Verificar regras diferentes para o Line provavelmente e se outro elemento tem
        // regras diferentes também. Avaliar se o tratamento será ignorar ou manter para redesenhar.

        if (node.areaBox) {
            resp.areaBox = node.areaBox
        }

        resp.opacity = node.opacity
        if (type === 'Artboard') {
            let pluginData = JSON.parse(node.pluginData)
            resp.boundsInParent = pluginData.boundsInParent
            resp.localBounds = pluginData.localBounds
            resp.globalBounds = pluginData.globalBounds
            resp.globalDrawBounds = pluginData.globalDrawBounds
            resp.topLeftInParent = pluginData.topLeftInParent
            resp.translation = pluginData.translation
            resp.localCenterPoint = pluginData.localCenterPoint
        } else {
            resp.boundsInParent = node.boundsInParent
            resp.localBounds = node.localBounds
            resp.globalBounds = node.globalBounds
            resp.globalDrawBounds = node.globalDrawBounds
            resp.topLeftInParent = node.topLeftInParent
            resp.translation = node.translation
            resp.localCenterPoint = node.localCenterPoint
        }
        // NOTE avaliar se será necessário no futuro
        // if (node.parent) {
        //     resp.parent = {
        //         boundsInParent: node.parent.boundsInParent,
        //         localBounds: node.parent.localBounds,
        //         globalBounds: node.parent.globalBounds,
        //         globalDrawBounds: node.parent.globalDrawBounds,
        //         topLeftInParent: node.parent.topLeftInParent,
        //         translation: node.parent.translation,
        //         localCenterPoint: node.parent.localCenterPoint,
        //     }
        // }

        // console.log(
        //     'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'
        // )
        // // console.log('--------------- node ---------------', node);
        // console.log('--------------- type ---------------', type);
        // console.log('--------------- name ---------------', node.name)
        // console.log('--------------- translation ---------------', node.translation);
        // console.log('--------------- rotation ---------------', Math.floor(node.rotation));
        // console.log(
        //     '--------------- globalBounds ---------------',
        //     node.globalBounds
        // )
        // console.log('--------------- localBounds ---------------', node.localBounds);
        // console.log('--------------- boundsInParent ---------------', node.boundsInParent);
        // console.log('--------------- topLeftInParent ---------------', node.topLeftInParent);
        // console.log('--------------- localCenterPoint ---------------', node.localCenterPoint);
        // console.log('--------------- drawBounds ---------------', node.globalDrawBounds);
        // console.log('--------------- shadow ---------------', node.shadow);
        // console.log('--------------- fill ---------------', node.fill);

        if (node.areaBox) {
            const currentSelecion = selection.items
            selection.items = [node]
            _commands.duplicate()
            const nText = selection.itemsIncludingLocked[0]

            nText.areaBox = null

            resp.alt = {}
            resp.alt.boundsInParent = nText.boundsInParent
            resp.alt.localBounds = nText.localBounds
            resp.alt.globalBounds = nText.globalBounds
            resp.alt.globalDrawBounds = nText.globalDrawBounds
            resp.alt.topLeftInParent = nText.topLeftInParent
            resp.alt.translation = nText.translation
            resp.alt.localCenterPoint = nText.localCenterPoint

            // nText.removeFromParent()
            selection.items = currentSelecion
        }

        let assets = []

        if (type === 'Rectangle') {
            await this.extractRectangleAttributes(node, assetsList)
                .then((rec) => {
                    assets = assets.concat(rec.assets)
                    resp = Object.assign(resp, rec.element)
                    elementObject = { element: resp, assets: assets }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
        } else if (type === 'Text') {
            await this.extractTextAttributes(
                node,
                selection,
                assetsList,
                commonFonts,
                usedFonts
            )
                .then((text) => {
                    assets = assets.concat(text.assets)
                    // console.log('--------------- IN REC ---------------', assets, textAssets);

                    resp = Object.assign(resp, text.element)
                    // console.log('--------------- RESP ON EXTRACT ---------------', JSON.stringify(resp));
                    elementObject = { element: resp, assets: assets }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
            // resp = Object.assign(resp, this.extractTextAttributes(node, selection))
            // elementObject = { element: resp, assets: assets }
        } else if (type === 'Path') {
            // resp = Object.assign(resp, this.extractPathAttributes(node))
            // elementObject = { element: resp, assets: assets }
            await this.extractPathAttributes(node, assetsList)
                .then((pathElement) => {
                    assets = assets.concat(pathElement.assets)
                    // console.log('--------------- IN REC ---------------', assets, recAssets);

                    resp = Object.assign(resp, pathElement.element)
                    // console.log('--------------- RESP ON EXTRACT ---------------', JSON.stringify(resp));
                    elementObject = { element: resp, assets: assets }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
        } else if (type === 'BooleanGroup') {
            // console.log('--------------- BOOL ---------------', node);
            await this.extractBooleanGroupAttributes(node, assetsList)
                .then((booleanGroupElement) => {
                    // console.log('--------------- booleanGroupElement ---------------', booleanGroupElement);
                    assets = assets.concat(booleanGroupElement.assets)
                    // console.log('--------------- IN REC ---------------', assets, recAssets);

                    resp = Object.assign(resp, booleanGroupElement.element)
                    // console.log('--------------- RESP ON EXTRACT ---------------', JSON.stringify(resp));
                    elementObject = { element: resp, assets: assets }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
        } else if (type === 'Polygon') {
            // console.log('--------------- BOOL ---------------', node);
            await this.extractPolygonAttributes(node, assetsList)
                .then((polygonElement) => {
                    // console.log('--------------- polygonElement ---------------', polygonElement);
                    assets = assets.concat(polygonElement.assets)
                    // console.log('--------------- IN REC ---------------', assets, recAssets);

                    resp = Object.assign(resp, polygonElement.element)
                    // console.log('--------------- RESP ON EXTRACT ---------------', JSON.stringify(resp));
                    elementObject = { element: resp, assets: assets }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
        } else if (type === 'Line') {
            // console.log('--------------- LINE ---------------', node);
            await this.extractLineAttributes(node, assetsList)
                .then((lineElement) => {
                    // console.log('--------------- lineElement ---------------', lineElement);
                    assets = assets.concat(lineElement.assets)
                    // console.log('--------------- IN REC ---------------', assets, recAssets);

                    resp = Object.assign(resp, lineElement.element)
                    // console.log('--------------- RESP ON EXTRACT ---------------', JSON.stringify(resp));
                    elementObject = { element: resp, assets: assets }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
        } else if (type === 'Group' || type === 'SymbolInstance') {
            // console.log('--------------- GROUP ---------------', node);
            await this.extractGroupAttributes(node, assetsList)
                .then((groupElement) => {
                    // console.log('--------------- groupElement ---------------', groupElement);
                    assets = assets.concat(groupElement.assets)
                    // console.log('--------------- IN REC ---------------', assets, recAssets);

                    resp = Object.assign(resp, groupElement.element)
                    // console.log('--------------- RESP ON EXTRACT ---------------', JSON.stringify(resp));
                    elementObject = { element: resp, assets: assets }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
            // resp = Object.assign(resp, this.extractGroupAttributes(node));
            // await manipulate.analyseGroup(node);// REVIEW analisar se está funcionando nesse cenário com assets. Funcionava antes;.
            // elementObject = { element: resp, assets: assets }
        } else if (type === 'RepeatGrid') {
            // console.log('--------------- REPEAT GRID ---------------', node);
            await this.extractRepeatGridAttributes(node, selection, assetsList)
                .then((repeatGridElement) => {
                    // console.log('--------------- repeatGridElement ---------------', repeatGridElement);
                    assets = assets.concat(repeatGridElement.assets)
                    // console.log('--------------- IN REC ---------------', assets, recAssets);

                    resp = Object.assign(resp, repeatGridElement.element)
                    // console.log('--------------- RESP ON EXTRACT ---------------', JSON.stringify(resp));
                    elementObject = { element: resp, assets: assets }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
            // resp = Object.assign(resp, this.extractRepeatGridAttributes(node));
            // elementObject = { element: resp, assets: assets }
        } else if (type === 'Artboard') {
            // } else if (node.pluginData && node.pluginData !== '' && JSON.parse(node.pluginData).type === 'Artboard') {
            await this.extractArtboardAttributes(node, selection, assetsList)
                .then((artboardElement) => {
                    // console.log('--------------- artboardElement ---------------', artboardElement);
                    assets = assets.concat(artboardElement.assets)
                    // console.log('--------------- IN REC ---------------', assets, recAssets);

                    resp = Object.assign(resp, artboardElement.element)
                    // console.log('--------------- RESP ON EXTRACT ---------------', JSON.stringify(resp));
                    elementObject = { element: resp, assets: assets }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
            // resp = Object.assign(resp, this.extractArtboardAttributes(node));
            // elementObject = { element: resp, assets: assets }
        } else if (type === 'Ellipse') {
            // resp = Object.assign(resp, this.extractEllipseAttributes(node))
            // elementObject = { element: resp, assets: assets }
            await this.extractEllipseAttributes(node, assetsList)
                .then((ellipseElement) => {
                    assets = assets.concat(ellipseElement.assets)
                    // console.log('--------------- IN REC ---------------', assets, recAssets);

                    resp = Object.assign(resp, ellipseElement.element)
                    // console.log('--------------- RESP ON EXTRACT ---------------', JSON.stringify(resp));
                    elementObject = { element: resp, assets: assets }
                })
                .catch((error) => {
                    console.log(error)
                    throw new Error(error)
                })
        }

        return elementObject
    },
    extractRectangleAttributes: async function(node, assetsList) {
        // ANCHOR extractRectangleAttributes
        // console.log(
        //     '--------------- EXTRACT RECTANGLE ---------------',
        //     node.name
        // )
        let elementObject

        let assets = []
        let instanceName = _utils.getInstanceName(node)
        let resp = {}
        let stripedName = `${instanceName}.png`
        // let stripedName = `${_utils
        //     .stripChar(_utils.getCleanName(node.name))
        //     .toLowerCase()}.png`
        let fill
        if (node.fill instanceof Color) {
            resp.fillType = 'color'
            fill = new Color(node.fill).toRgba(true)
            // } else if (node.fill && node.fill.gradientTransform) {
            // } else if (node.fill instanceof RadialGradient) {
            //   console.log('--------------- RADIAL ---------------', node.fill);
            // } else if (node.fill instanceof LinearGradient) {
            //   console.log('--------------- LINEAR ---------------', node.fill);
        } else if (node.fill instanceof ImageFill) {
            resp.fillType = 'image'
            // _storage.logObject(node, 'node');
            // _storage.logObject(node.fill, 'node fill');
            // console.log('--------------- FILL ---------------', node.fillEnabled);
            // console.log('--------------- FILL ---------------', node.fill.toString());
            const nodeFillString = node.fill.toString()
            let endIndex
            // let startIndex;
            if (nodeFillString.search('ImageFill') > -1) {
                resp.fileName = stripedName
                resp.filePath = stripedName
            } else {
                endIndex = nodeFillString.length - 1
                // startIndex = (nodeFillString.lastIndexOf('/') + 1);
                resp.fileName = stripedName
                resp.filePath = nodeFillString.substring(10, endIndex)
            }
            fill = { a: 0, r: 255, g: 255, b: 255 }
            // console.log('--------------- filename ---------------', resp.filePath);
            // console.log('--------------- filename ---------------', fileName, nodeFillString, nodeFillString.length, startIndex, endIndex);
        } else if (
            node.fill instanceof RadialGradient ||
            node.fill instanceof LinearGradient
        ) {
            resp.fillType = 'gradient'
            resp.fileName = stripedName
            resp.filePath = stripedName
        }
        if (fill) {
            resp.fill = fill
            resp.fillEnabled = node.fillEnabled
        } else {
            // console.log('--------------- FILL ---------------', node.name, node.fill);
            // if (node.fillEnabled) {
            //   resp.fileName = stripedName;
            //   resp.filePath = stripedName;
            // }
            // resp.fill = { a: 0, r: 255, g: 255, b: 255 }
            resp.fill = null
            resp.fillEnabled = false
        }
        // console.log(
        //     '--------------- info ---------------',
        //     node.name,
        //     fill,
        //     resp.fileName
        // )
        resp.fillEnabled = node.fillEnabled
        resp.stroke = new Color(node.stroke).toRgba(true)
        resp.strokeWidth = node.strokeWidth
        resp.strokePosition = node.strokePosition
        resp.strokeEndCaps = node.strokeEndCaps
        resp.strokeEnabled = node.strokeEnabled ? node.strokeEnabled : false

        if (node.shadow && node.shadow.visible) {
            resp.shadow = {
                x: node.shadow.x,
                y: node.shadow.y,
                blur: node.shadow.blur,
                color: new Color(node.shadow.color).toRgba(true),
                visible: node.shadow.visible,
            }
        }

        if (node.blur && node.blur.visible) {
            resp.fileName = stripedName
            resp.filePath = stripedName
            resp.blur = {
                blurAmount: node.blur.blurAmount,
                brightnessAmount: node.blur.brightnessAmount,
                fillOpacity: node.blur.fillOpacity,
                isBackgroundEffect: node.blur.isBackgroundEffect,
                visible: node.blur.visible,
            }
        }

        if (node.cornerRadii) {
            resp.cornerRadii = {
                topLeft: node.cornerRadii.topLeft,
                topRight: node.cornerRadii.topRight,
                bottomLeft: node.cornerRadii.bottomLeft,
                bottomRight: node.cornerRadii.bottomRight,
            }
        }

        if (node.markedForExport) {
            resp.markedForExport = node.markedForExport
            // resp.fileName = stripedName;
            // resp.filePath = stripedName;
        }

        // if (resp.filePath && resp.filePath !== '' && (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)) {
        if (
            (node.markedForExport && node.markedForExport === true) ||
            (resp.filePath &&
                resp.filePath !== '' &&
                (node.globalBounds.width > 0.99 ||
                    node.globalBounds.height > 0.99))
        ) {
            // console.log('--------------- RESP FILE PATH ---------------', resp.filePath);
            // console.log('--------------- IMG REC ---------------', node.name);
            // const nodeVisible = node.visible;
            // if (node.visible === false) {
            //   node.visible = true;
            // }
            if (!resp.fileName || resp.fileName === '') {
                resp.fileName = stripedName
                resp.filePath = stripedName
            }
            const equals = resp.fileName === resp.filePath
            resp.fileName = this.checkAndRenameFileName(
                resp.fileName,
                assetsList
            )
            if (equals) {
                resp.filePath = resp.fileName
            }

            let elemShadow
            // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
            if (node.globalBounds.width > 0 && node.globalBounds.height > 0) {
                node.strokeEnabled = false
            }
            if (node.shadow) {
                elemShadow = node.shadow
                elemShadow.visible = false
                node.shadow = elemShadow
            }
            // }

            await _storage
                .saveTempImage(node, `${node.guid}.png`)
                .then((base64) => {
                    // resp.base64 = base64;

                    assets.push({
                        element: 'Rectangle',
                        type: 'image',
                        extension: 'png',
                        name: node.name,
                        guid: node.guid,
                        fileName: resp.fileName,
                        filePath: resp.filePath,
                        base64: base64,
                        visible: node.visible,
                        width: node.globalDrawBounds.width,
                        height: node.globalDrawBounds.height,
                        x: node.x,
                        y: node.y,
                        opacity: node.opacity,
                    })

                    // console.log('--------------- base64 ---------------', base64.substr(0, 50));
                    elementObject = { element: resp, assets: assets }
                    // return resp;
                })
                .catch((error) => {
                    console.log(error)
                })

            // node.visible = nodeVisible;

            // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
            node.strokeEnabled = resp.strokeEnabled
            if (node.shadow) {
                elemShadow.visible =
                    resp.shadow && resp.shadow.visible === true ? true : false
                node.shadow = elemShadow
            }
            // }

            // return resp;
            // _storage.saveTempImage(node, `${node.guid}.png`, (base64) => {
            //     resp.base64 = base64;
            //     console.log('--------------- base64 ---------------', base64.substr(0, 50));
            //     return resp;
            // });
        } else {
            elementObject = { element: resp, assets: assets }
        }

        return elementObject
    },
    extractTextAttributes: async function(
        node,
        selection,
        assetsList,
        commonFonts,
        usedFonts
    ) {
        // ANCHOR extractTextAttributes
        let elementObject

        let resp = {}
        let instanceName = _utils.getInstanceName(node)
        let stripedName = `${instanceName}.png`

        resp.text = node.text
        if (node.fill) {
            resp.fill = new Color(node.fill).toRgba(true)
            resp.fillEnabled = node.fillEnabled
        } else {
            // resp.fill = { a: 0, r: 255, g: 255, b: 255 }
            resp.fill = null
            resp.fillEnabled = false
        }
        resp.stroke = new Color(node.stroke).toRgba(true)
        resp.strokeWidth = node.strokeWidth
        // resp.strokePosition = node.strokePosition
        resp.strokeEndCaps = node.strokeEndCaps
        resp.strokeEnabled =
            node.strokeEnabled && node.strokeEnabled === true
                ? node.strokeEnabled
                : false
        resp.textAlign = node.textAlign
        resp.fontSize = node.fontSize
        resp.fontStyle = node.fontStyle
        let embedFont = false
        if (usedFonts) {
            Object.keys(usedFonts).forEach((index) => {
                if (node.fontFamily === usedFonts[index].name) {
                    embedFont = true
                }
            })
        }
        let unusualFont = true
        Object.keys(commonFonts).forEach((index) => {
            if (commonFonts[index] === node.fontFamily) {
                unusualFont = false
            }
        })
        if (unusualFont && embedFont) {
            let fontInstanceName = `${_utils
                .stripChar(node.fontFamily)
                .toLowerCase()}_${_utils
                .stripChar(node.fontStyle)
                .toLowerCase()}`
            resp.fontFamily = fontInstanceName
        } else {
            resp.fontFamily = node.fontFamily
        }
        resp.originalFontFamily = node.fontFamily
        resp.charSpacing = node.charSpacing
        resp.underline = node.underline
        // console.log('--------------- UNDERLINE ---------------', node.underline);
        resp.flipY = node.flipY
        resp.lineSpacing = node.lineSpacing
        resp.paragraphSpacing = node.paragraphSpacing

        if (node.shadow && node.shadow.visible) {
            resp.shadow = {
                x: node.shadow.x,
                y: node.shadow.y,
                blur: node.shadow.blur,
                color: new Color(node.shadow.color).toRgba(true),
                visible: node.shadow.visible,
            }
        }

        if (node.styleRanges && node.styleRanges.length > 0) {
            resp.styleRanges = []
            // console.log('--------------- STYLE RANGE VERIFICATION ---------------', node.name, node.lineSpacing, node.text);
            let count = 0
            Object.keys(node.styleRanges).forEach((index) => {
                let length = node.styleRanges[index].length
                if (node.styleRanges.length === parseFloat(index) + 1) {
                    length = node.text.substring(count, node.text.length).length
                }

                let fontFamilySR = node.styleRanges[index].fontFamily
                let embedFont = false
                if (usedFonts) {
                    Object.keys(usedFonts).forEach((index) => {
                        if (fontFamilySR === usedFonts[index].name) {
                            embedFont = true
                        }
                    })
                }
                let unusualFont = true
                Object.keys(commonFonts).forEach((index) => {
                    if (commonFonts[index] === fontFamilySR) {
                        unusualFont = false
                    }
                })
                if (unusualFont && embedFont) {
                    let fontInstanceName = `${_utils
                        .stripChar(fontFamilySR)
                        .toLowerCase()}_${_utils
                        .stripChar(node.styleRanges[index].fontStyle)
                        .toLowerCase()}`
                    fontFamilySR = fontInstanceName
                }

                resp.styleRanges.push({
                    length: length,
                    fill: new Color(node.styleRanges[index].fill).toRgba(true),
                    fontSize: node.styleRanges[index].fontSize,
                    fontStyle: node.styleRanges[index].fontStyle,
                    originalFontFamily: node.styleRanges[index].fontFamily,
                    fontFamily: fontFamilySR,
                    charSpacing: node.styleRanges[index].charSpacing,
                    underline: node.styleRanges[index].underline,
                })
                // console.log('--------------- STYLE RANGE ---------------', {
                //   length: length,
                //   fill: new Color(node.styleRanges[index].fill).toRgba(true),
                //   fontSize: node.styleRanges[index].fontSize,
                //   fontStyle: node.styleRanges[index].fontStyle,
                //   fontFamily: node.styleRanges[index].fontFamily,
                //   charSpacing: node.styleRanges[index].charSpacing,
                //   underline: node.styleRanges[index].underline
                // });
                count += node.styleRanges[index].length
            })
        }

        resp.clippedByArea = false
        if (node.areaBox) {
            resp.areaBox = {
                width: node.areaBox.width,
                height: node.areaBox.height,
            }
            resp.clippedByArea = node.clippedByArea
        }

        // const text = node.text;
        // const areaBox = node.areaBox;
        // const styleRanges = node.styleRanges;

        const currentSelecion = selection.items
        selection.items = [node]
        // _commands.duplicate()
        // const nText = selection.items[0]
        const nText = selection.itemsIncludingLocked[0]

        /** BODY **/
        nText.text = 'a'
        nText.areaBox = null

        resp.charHeight = nText.localBounds.height

        // nText.removeFromParent()
        selection.items = currentSelecion

        // node.text = text;
        // node.areaBox = areaBox;
        // node.styleRanges = styleRanges;

        if (node.markedForExport) {
            resp.markedForExport = node.markedForExport
            // resp.fileName = stripedName;
            // resp.filePath = stripedName;
        }

        // if ((node.visible && (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)) || (resp.blur && resp.blur.visible)) {
        if (
            node.visible &&
            resp.filePath &&
            resp.filePath !== '' &&
            (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)
        ) {
            // console.log('--------------- PATH SAVE TEMP ---------------', node.name, stripedName);
            if (resp.fileName) {
                if (resp.fileName === '') {
                    resp.fileName = stripedName
                    resp.filePath = stripedName
                }
                const equals = resp.fileName === resp.filePath
                resp.fileName = this.checkAndRenameFileName(
                    resp.fileName,
                    assetsList
                )
                if (equals) {
                    resp.filePath = resp.fileName
                }
                stripedName = resp.fileName
            }
            await _storage
                .saveTempImage(node, `${node.guid}.png`)
                .then((base64) => {
                    // resp.base64 = base64;

                    let assets = []

                    assets.push({
                        element: 'Text',
                        type: 'image',
                        extension: 'png',
                        name: node.name,
                        guid: node.guid,
                        fileName: stripedName,
                        filePath: resp.filePath ? resp.filePath : stripedName,
                        base64: base64,
                        visible: node.visible,
                        width: node.globalDrawBounds.width,
                        height: node.globalDrawBounds.height,
                        x: node.globalDrawBounds.x,
                        y: node.globalDrawBounds.y,
                        opacity: node.opacity,
                    })

                    // console.log('--------------- base64 ---------------', base64.substr(0, 50));
                    elementObject = { element: resp, assets: assets }
                    // return resp;
                })
                .catch((error) => {
                    console.log(error)
                })
        } else {
            let assets = []

            elementObject = { element: resp, assets: assets }
        }

        return elementObject
    },
    extractPathAttributes: async function(node, assetsList) {
        // ANCHOR extractPathAttributes
        let elementObject

        let resp = {}
        let instanceName = _utils.getInstanceName(node)
        let stripedName = `${instanceName}.png`
        // let stripedName = `${_utils
        //     .stripChar(_utils.getCleanName(node.name))
        //     .toLowerCase()}.png`
        // console.log('--------------- EXPORT ---------------', node.markedForExport)
        let fill
        // console.log('--------------- info ---------------', node.fill instanceof Color);
        // console.log('--------------- info ---------------', node.fill instanceof ImageFill);
        if (node.fill instanceof Color) {
            resp.fillType = 'color'
            fill = new Color(node.fill).toRgba(true)
        } else if (node.fill instanceof ImageFill) {
            resp.fillType = 'image'
            // _storage.logObject(node, 'node');
            // _storage.logObject(node.fill, 'node fill');
            // console.log('--------------- FILL ---------------', node.fillEnabled);
            // console.log('--------------- FILL ---------------', node.fill.toString());
            const nodeFillString = node.fill.toString()
            let endIndex
            // let startIndex;
            if (nodeFillString.search('ImageFill') > -1) {
                resp.fileName = stripedName
                resp.filePath = stripedName
            } else {
                endIndex = nodeFillString.length - 1
                // startIndex = (nodeFillString.lastIndexOf('/') + 1);
                resp.fileName = stripedName
                resp.filePath = nodeFillString.substring(10, endIndex)
            }
            fill = { a: 0, r: 255, g: 255, b: 255 }
            // console.log('--------------- filename ---------------', resp.filePath);
            // console.log('--------------- filename ---------------', fileName, nodeFillString, nodeFillString.length, startIndex, endIndex);
        } else if (
            node.fill instanceof RadialGradient ||
            node.fill instanceof LinearGradient
        ) {
            resp.fillType = 'gradient'
            resp.fileName = stripedName
            resp.filePath = stripedName
        }
        // console.log('--------------- FILE PATH ---------------', resp.fileName);
        if (fill) {
            resp.fill = fill
            resp.fillEnabled = node.fillEnabled
        } else {
            // if (node.fillEnabled) {
            //   resp.fileName = stripedName;
            //   resp.filePath = stripedName;
            // }
            // resp.fill = { a: 0, r: 255, g: 255, b: 255 }
            resp.fill = null
            resp.fillEnabled = false
        }
        resp.stroke = new Color(node.stroke).toRgba(true)
        resp.strokeWidth = node.strokeWidth
        resp.strokePosition = node.strokePosition
        resp.strokeEndCaps = node.strokeEndCaps
        resp.strokeEnabled = node.strokeEnabled ? node.strokeEnabled : false
        // resp.pathData = node.pathData
        resp.pathData = `path-data-${node.guid}`

        // TODO implementar no futuro o export e server
        let assets = []
        assets.push({
            element: 'Path',
            type: 'vector',
            extension: 'svg',
            name: node.name,
            guid: node.guid,
            fileName: `${node.guid}.svg`,
            pathData: node.pathData,
            visible: node.visible,
            width: node.globalDrawBounds.width,
            height: node.globalDrawBounds.height,
            x: node.globalDrawBounds.x,
            y: node.globalDrawBounds.y,
            opacity: node.opacity,
        })

        if (node.shadow && node.shadow.visible) {
            resp.shadow = {
                x: node.shadow.x,
                y: node.shadow.y,
                blur: node.shadow.blur,
                color: new Color(node.shadow.color).toRgba(true),
                visible: node.shadow.visible,
            }
        }

        if (node.blur && node.blur.visible) {
            resp.fileName = stripedName
            resp.filePath = stripedName
            resp.blur = {
                blurAmount: node.blur.blurAmount,
                brightnessAmount: node.blur.brightnessAmount,
                fillOpacity: node.blur.fillOpacity,
                isBackgroundEffect: node.blur.isBackgroundEffect,
                visible: node.blur.visible,
            }
        }

        if (node.markedForExport) {
            resp.markedForExport = node.markedForExport
            // resp.fileName = stripedName;
            // resp.filePath = stripedName;
        }

        // if ((node.visible && (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)) || (resp.blur && resp.blur.visible)) {
        if (
            resp.filePath &&
            resp.filePath !== '' &&
            (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)
        ) {
            // console.log('--------------- PATH SAVE TEMP ---------------', node.name, stripedName);
            // const nodeVisible = node.visible;
            // if (node.visible === false) {
            //   node.visible = true;
            // }
            if (resp.fileName) {
                if (resp.fileName === '') {
                    resp.fileName = stripedName
                    resp.filePath = stripedName
                }
                const equals = resp.fileName === resp.filePath
                resp.fileName = this.checkAndRenameFileName(
                    resp.fileName,
                    assetsList
                )
                if (equals) {
                    resp.filePath = resp.fileName
                }
                stripedName = resp.fileName
            }

            let elemShadow
            // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
            if (node.globalBounds.width > 0 && node.globalBounds.height > 0) {
                node.strokeEnabled = false
            }
            if (node.shadow) {
                elemShadow = node.shadow
                elemShadow.visible = false
                node.shadow = elemShadow
            }
            // }
            await _storage
                .saveTempImage(node, `${node.guid}.png`)
                .then((base64) => {
                    // resp.base64 = base64;

                    assets.push({
                        element: 'Path',
                        type: 'image',
                        extension: 'png',
                        name: node.name,
                        guid: node.guid,
                        fileName: stripedName,
                        filePath: resp.filePath ? resp.filePath : stripedName,
                        base64: base64,
                        visible: node.visible,
                        width: node.globalDrawBounds.width,
                        height: node.globalDrawBounds.height,
                        x: node.globalDrawBounds.x,
                        y: node.globalDrawBounds.y,
                        opacity: node.opacity,
                    })

                    // console.log('--------------- base64 ---------------', base64.substr(0, 50));
                    elementObject = { element: resp, assets: assets }
                    // return resp;
                })
                .catch((error) => {
                    console.log(error)
                })
            // node.visible = nodeVisible;
            // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
            node.strokeEnabled = resp.strokeEnabled
            if (node.shadow) {
                elemShadow.visible =
                    resp.shadow && resp.shadow.visible === true ? true : false
                node.shadow = elemShadow
            }
            // }
        } else {
            elementObject = { element: resp, assets: assets }
        }

        return elementObject
    },
    extractBooleanGroupAttributes: async function(node, assetsList) {
        // ANCHOR extractBooleanGroupAttributes
        let elementObject

        let resp = {}
        let instanceName = _utils.getInstanceName(node)
        let stripedName = `${instanceName}.png`
        // let stripedName = `${_utils
        //     .stripChar(_utils.getCleanName(node.name))
        //     .toLowerCase()}.png`
        // console.log('--------------- EXPORT ---------------', node.markedForExport)
        let fill
        // console.log('--------------- info ---------------', node.fill instanceof Color);
        // console.log('--------------- info ---------------', node.fill instanceof ImageFill);
        if (node.fill instanceof Color) {
            resp.fillType = 'color'
            fill = new Color(node.fill).toRgba(true)
        } else if (node.fill instanceof ImageFill) {
            resp.fillType = 'image'
            // _storage.logObject(node, 'node');
            // _storage.logObject(node.fill, 'node fill');
            // console.log('--------------- FILL ---------------', node.fillEnabled);
            // console.log('--------------- FILL ---------------', node.fill.toString());
            const nodeFillString = node.fill.toString()
            let endIndex
            // let startIndex;
            if (nodeFillString.search('ImageFill') > -1) {
                resp.fileName = stripedName
                resp.filePath = stripedName
            } else {
                endIndex = nodeFillString.length - 1
                // startIndex = (nodeFillString.lastIndexOf('/') + 1);
                resp.fileName = stripedName
                resp.filePath = nodeFillString.substring(10, endIndex)
            }
            fill = { a: 0, r: 255, g: 255, b: 255 }
            // console.log('--------------- filename ---------------', resp.filePath);
            // console.log('--------------- filename ---------------', fileName, nodeFillString, nodeFillString.length, startIndex, endIndex);
        } else if (
            node.fill instanceof RadialGradient ||
            node.fill instanceof LinearGradient
        ) {
            resp.fillType = 'gradient'
            resp.fileName = stripedName
            resp.filePath = stripedName
        }
        // console.log('--------------- FILE PATH ---------------', resp.fileName);
        if (fill) {
            resp.fill = fill
            resp.fillEnabled = node.fillEnabled
        } else {
            // if (node.fillEnabled) {
            //   resp.fileName = stripedName;
            //   resp.filePath = stripedName;
            // }
            // resp.fill = { a: 0, r: 255, g: 255, b: 255 }
            resp.fill = null
            resp.fillEnabled = false
        }
        resp.stroke = new Color(node.stroke).toRgba(true)
        resp.strokeWidth = node.strokeWidth
        resp.strokePosition = node.strokePosition
        resp.strokeEndCaps = node.strokeEndCaps
        resp.strokeEnabled = node.strokeEnabled ? node.strokeEnabled : false
        // resp.pathData = node.pathData
        resp.pathData = `path-data-${node.guid}`

        // TODO implementar no futuro o export e server
        let assets = []
        assets.push({
            element: 'BooleanGroup',
            type: 'vector',
            extension: 'svg',
            name: node.name,
            guid: node.guid,
            fileName: `${node.guid}.svg`,
            pathData: node.pathData,
            visible: node.visible,
            width: node.globalDrawBounds.width,
            height: node.globalDrawBounds.height,
            x: node.globalDrawBounds.x,
            y: node.globalDrawBounds.y,
            opacity: node.opacity,
        })

        if (node.shadow && node.shadow.visible) {
            resp.shadow = {
                x: node.shadow.x,
                y: node.shadow.y,
                blur: node.shadow.blur,
                color: new Color(node.shadow.color).toRgba(true),
                visible: node.shadow.visible,
            }
        }

        if (node.blur && node.blur.visible) {
            resp.fileName = stripedName
            resp.filePath = stripedName
            resp.blur = {
                blurAmount: node.blur.blurAmount,
                brightnessAmount: node.blur.brightnessAmount,
                fillOpacity: node.blur.fillOpacity,
                isBackgroundEffect: node.blur.isBackgroundEffect,
                visible: node.blur.visible,
            }
        }

        if (node.markedForExport) {
            resp.markedForExport = node.markedForExport
            // resp.fileName = stripedName;
            // resp.filePath = stripedName;
        }

        // if ((node.visible && (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)) || (resp.blur && resp.blur.visible)) {
        if (resp.filePath && resp.filePath !== '') {
            if (
                node.globalBounds.width > 0.99 ||
                node.globalBounds.height > 0.99
            ) {
                // const nodeVisible = node.visible;
                // if (node.visible === false) {
                //   node.visible = true;
                // }
                // console.log('--------------- BOOLEAN GROUP SAVE TEMP ---------------', node.name);
                // stripedName = this.checkAndRenameFileName(stripedName, assetsList)
                // resp.fileName = stripedName
                // resp.filePath = stripedName
                if (resp.fileName) {
                    if (resp.fileName === '') {
                        resp.fileName = stripedName
                        resp.filePath = stripedName
                    }
                    const equals = resp.fileName === resp.filePath
                    resp.fileName = this.checkAndRenameFileName(
                        resp.fileName,
                        assetsList
                    )
                    if (equals) {
                        resp.filePath = resp.fileName
                    }
                    stripedName = resp.fileName
                }

                let elemShadow
                // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
                if (
                    node.globalBounds.width > 0 &&
                    node.globalBounds.height > 0
                ) {
                    node.strokeEnabled = false
                }
                if (node.shadow) {
                    elemShadow = node.shadow
                    elemShadow.visible = false
                    node.shadow = elemShadow
                }
                // }
                await _storage
                    .saveTempImage(node, `${node.guid}.png`)
                    .then((base64) => {
                        // resp.base64 = base64;

                        assets.push({
                            element: 'BooleanGroup',
                            type: 'image',
                            extension: 'png',
                            name: node.name,
                            guid: node.guid,
                            fileName: stripedName,
                            filePath: resp.filePath
                                ? resp.filePath
                                : stripedName,
                            base64: base64,
                            visible: node.visible,
                            width: node.globalDrawBounds.width,
                            height: node.globalDrawBounds.height,
                            x: node.globalDrawBounds.x,
                            y: node.globalDrawBounds.y,
                            opacity: node.opacity,
                        })

                        // console.log('--------------- base64 ---------------', base64.substr(0, 50));
                        elementObject = { element: resp, assets: assets }
                        // return resp;
                    })
                    .catch((error) => {
                        console.log(error)
                    })

                // node.visible = nodeVisible;
                // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
                node.strokeEnabled = resp.strokeEnabled
                if (node.shadow) {
                    elemShadow.visible =
                        resp.shadow && resp.shadow.visible === true
                            ? true
                            : false
                    node.shadow = elemShadow
                }
                // }
            }
        } else {
            elementObject = { element: resp, assets: assets }
        }

        return elementObject
    },
    extractPolygonAttributes: async function(node, assetsList) {
        // ANCHOR extractPolygonAttributes
        let elementObject

        let resp = {}
        let instanceName = _utils.getInstanceName(node)
        let stripedName = `${instanceName}.png`
        // let stripedName = `${_utils
        //     .stripChar(_utils.getCleanName(node.name))
        //     .toLowerCase()}.png`
        // console.log('--------------- EXPORT ---------------', node.markedForExport)
        let fill
        // console.log('--------------- info ---------------', node.fill instanceof Color);
        // console.log('--------------- info ---------------', node.fill instanceof ImageFill);
        if (node.fill instanceof Color) {
            resp.fillType = 'color'
            fill = new Color(node.fill).toRgba(true)
        } else if (node.fill instanceof ImageFill) {
            resp.fillType = 'image'
            // _storage.logObject(node, 'node');
            // _storage.logObject(node.fill, 'node fill');
            // console.log('--------------- FILL ---------------', node.fillEnabled);
            // console.log('--------------- FILL ---------------', node.fill.toString());
            const nodeFillString = node.fill.toString()
            let endIndex
            // let startIndex;
            if (nodeFillString.search('ImageFill') > -1) {
                resp.fileName = stripedName
                resp.filePath = stripedName
            } else {
                endIndex = nodeFillString.length - 1
                // startIndex = (nodeFillString.lastIndexOf('/') + 1);
                resp.fileName = stripedName
                resp.filePath = nodeFillString.substring(10, endIndex)
            }
            fill = { a: 0, r: 255, g: 255, b: 255 }
            // console.log('--------------- filename ---------------', resp.filePath);
            // console.log('--------------- filename ---------------', fileName, nodeFillString, nodeFillString.length, startIndex, endIndex);
        } else if (
            node.fill instanceof RadialGradient ||
            node.fill instanceof LinearGradient
        ) {
            resp.fillType = 'gradient'
            resp.fileName = stripedName
            resp.filePath = stripedName
        }
        // console.log('--------------- FILE PATH ---------------', resp.fileName);
        if (fill) {
            resp.fill = fill
            resp.fillEnabled = node.fillEnabled
        } else {
            // if (node.fillEnabled) {
            //   resp.fileName = stripedName;
            //   resp.filePath = stripedName;
            // }
            // resp.fill = { a: 0, r: 255, g: 255, b: 255 }
            resp.fill = null
            resp.fillEnabled = false
        }
        resp.stroke = new Color(node.stroke).toRgba(true)
        resp.strokeWidth = node.strokeWidth
        resp.strokePosition = node.strokePosition
        resp.strokeEndCaps = node.strokeEndCaps
        resp.strokeEnabled = node.strokeEnabled ? node.strokeEnabled : false
        // resp.pathData = node.pathData
        resp.pathData = `path-data-${node.guid}`

        // TODO implementar no futuro o export e server
        let assets = []
        assets.push({
            element: 'Polygon',
            type: 'vector',
            extension: 'svg',
            name: node.name,
            guid: node.guid,
            fileName: `${node.guid}.svg`,
            pathData: node.pathData,
            visible: node.visible,
            width: node.globalDrawBounds.width,
            height: node.globalDrawBounds.height,
            x: node.globalDrawBounds.x,
            y: node.globalDrawBounds.y,
            opacity: node.opacity,
        })
        resp.cornerCount = node.cornerCount
        resp.hasRoundedCorners = node.hasRoundedCorners

        if (node.cornerRadii) {
            resp.cornerRadii = {
                topLeft: node.cornerRadii.topLeft,
                topRight: node.cornerRadii.topRight,
                bottomLeft: node.cornerRadii.bottomLeft,
                bottomRight: node.cornerRadii.bottomRight,
            }
        }

        if (node.shadow && node.shadow.visible) {
            resp.shadow = {
                x: node.shadow.x,
                y: node.shadow.y,
                blur: node.shadow.blur,
                color: new Color(node.shadow.color).toRgba(true),
                visible: node.shadow.visible,
            }
        }

        if (node.blur && node.blur.visible) {
            resp.fileName = stripedName
            resp.filePath = stripedName
            resp.blur = {
                blurAmount: node.blur.blurAmount,
                brightnessAmount: node.blur.brightnessAmount,
                fillOpacity: node.blur.fillOpacity,
                isBackgroundEffect: node.blur.isBackgroundEffect,
                visible: node.blur.visible,
            }
        }

        if (node.markedForExport) {
            resp.markedForExport = node.markedForExport
            // resp.fileName = stripedName;
            // resp.filePath = stripedName;
        }

        // if ((node.visible && (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)) || (resp.blur && resp.blur.visible)) {
        if (resp.filePath && resp.filePath !== '') {
            if (
                node.globalBounds.width > 0.99 ||
                node.globalBounds.height > 0.99
            ) {
                // const nodeVisible = node.visible;
                // if (node.visible === false) {
                //   node.visible = true;
                // }
                // console.log('--------------- BOOLEAN GROUP SAVE TEMP ---------------', node.name);
                // stripedName = this.checkAndRenameFileName(stripedName, assetsList)
                // resp.fileName = stripedName
                // resp.filePath = stripedName
                if (resp.fileName) {
                    if (resp.fileName === '') {
                        resp.fileName = stripedName
                        resp.filePath = stripedName
                    }
                    const equals = resp.fileName === resp.filePath
                    resp.fileName = this.checkAndRenameFileName(
                        resp.fileName,
                        assetsList
                    )
                    if (equals) {
                        resp.filePath = resp.fileName
                    }
                    stripedName = resp.fileName
                }

                let elemShadow
                // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
                if (
                    node.globalBounds.width > 0 &&
                    node.globalBounds.height > 0
                ) {
                    node.strokeEnabled = false
                }
                if (node.shadow) {
                    elemShadow = node.shadow
                    elemShadow.visible = false
                    node.shadow = elemShadow
                }
                // }
                await _storage
                    .saveTempImage(node, `${node.guid}.png`)
                    .then((base64) => {
                        // resp.base64 = base64;

                        assets.push({
                            element: 'Polygon',
                            type: 'image',
                            extension: 'png',
                            name: node.name,
                            guid: node.guid,
                            fileName: stripedName,
                            filePath: resp.filePath
                                ? resp.filePath
                                : stripedName,
                            base64: base64,
                            visible: node.visible,
                            width: node.globalDrawBounds.width,
                            height: node.globalDrawBounds.height,
                            x: node.globalDrawBounds.x,
                            y: node.globalDrawBounds.y,
                            opacity: node.opacity,
                        })

                        // console.log('--------------- base64 ---------------', base64.substr(0, 50));
                        elementObject = { element: resp, assets: assets }
                        // return resp;
                    })
                    .catch((error) => {
                        console.log(error)
                    })

                // node.visible = nodeVisible;
                // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
                node.strokeEnabled = resp.strokeEnabled
                if (node.shadow) {
                    elemShadow.visible =
                        resp.shadow && resp.shadow.visible === true
                            ? true
                            : false
                    node.shadow = elemShadow
                }
                // }
            }
        } else {
            elementObject = { element: resp, assets: assets }
        }

        return elementObject
    },
    extractLineAttributes: async function(node, assetsList) {
        // ANCHOR extractLineAttributes
        let elementObject

        let resp = {}
        let instanceName = _utils.getInstanceName(node)
        let stripedName = `${instanceName}.png`
        // let stripedName = `${_utils
        //     .stripChar(_utils.getCleanName(node.name))
        //     .toLowerCase()}.png`
        // console.log('--------------- EXPORT ---------------', node.markedForExport)
        // console.log('--------------- DENTRO LINE ---------------', node.name, node.fill);

        resp.start = node.start
        resp.end = node.end
        if (node.fill instanceof Color) {
            resp.fillType = 'color'
            resp.fill = new Color(node.fill).toRgba(true)
            resp.fillEnabled = node.fillEnabled
        } else {
            if (
                node.fill instanceof RadialGradient ||
                node.fill instanceof LinearGradient
            ) {
                resp.fillType = 'gradient'
                resp.fileName = stripedName
                resp.filePath = stripedName
            }
            // resp.fill = { a: 0, r: 255, g: 255, b: 255 }
            resp.fill = null
            resp.fillEnabled = false
        }
        resp.stroke = new Color(node.stroke).toRgba(true)
        resp.strokeWidth = node.strokeWidth
        resp.strokePosition = node.strokePosition
        resp.strokeEndCaps = node.strokeEndCaps
        resp.strokeEnabled = node.strokeEnabled ? node.strokeEnabled : false
        // resp.pathData = node.pathData
        resp.pathData = `path-data-${node.guid}`

        // TODO implementar no futuro o export e server
        let assets = []
        assets.push({
            element: 'Line',
            type: 'vector',
            extension: 'svg',
            name: node.name,
            guid: node.guid,
            fileName: `${node.guid}.svg`,
            pathData: node.pathData,
            visible: node.visible,
            width: node.globalDrawBounds.width,
            height: node.globalDrawBounds.height,
            x: node.globalDrawBounds.x,
            y: node.globalDrawBounds.y,
            opacity: node.opacity,
        })

        if (node.shadow && node.shadow.visible) {
            resp.shadow = {
                x: node.shadow.x,
                y: node.shadow.y,
                blur: node.shadow.blur,
                color: new Color(node.shadow.color).toRgba(true),
                visible: node.shadow.visible,
            }
        }

        if (node.blur && node.blur.visible) {
            resp.fileName = stripedName
            resp.filePath = stripedName
            resp.blur = {
                blurAmount: node.blur.blurAmount,
                brightnessAmount: node.blur.brightnessAmount,
                fillOpacity: node.blur.fillOpacity,
                isBackgroundEffect: node.blur.isBackgroundEffect,
                visible: node.blur.visible,
            }
        }

        if (node.markedForExport && node.markedForExport === true) {
            resp.markedForExport = node.markedForExport
            // resp.fileName = stripedName;
            // resp.filePath = stripedName;
        }

        // if ((node.visible && (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)) || (resp.blur && resp.blur.visible)) {
        if (
            resp.filePath &&
            resp.filePath !== '' &&
            (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)
        ) {
            // console.log('--------------- LINE SAVE TEMP ---------------', node);
            // stripedName = this.checkAndRenameFileName(stripedName, assetsList)
            // resp.fileName = stripedName
            // resp.filePath = stripedName
            // const nodeVisible = node.visible;
            // if (node.visible === false) {
            //   node.visible = true;
            // }
            if (resp.fileName) {
                if (resp.fileName === '') {
                    resp.fileName = stripedName
                    resp.filePath = stripedName
                }
                const equals = resp.fileName === resp.filePath
                resp.fileName = this.checkAndRenameFileName(
                    resp.fileName,
                    assetsList
                )
                if (equals) {
                    resp.filePath = resp.fileName
                }
                stripedName = resp.fileName
            }

            let elemShadow
            // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
            // node.strokeEnabled = false
            if (node.shadow) {
                elemShadow = node.shadow
                elemShadow.visible = false
                node.shadow = elemShadow
            }
            // }
            await _storage
                .saveTempImage(node, `${node.guid}.png`)
                .then((base64) => {
                    // resp.base64 = base64;

                    assets.push({
                        element: 'Line',
                        type: 'image',
                        extension: 'png',
                        name: node.name,
                        guid: node.guid,
                        fileName: stripedName,
                        filePath: stripedName,
                        base64: base64,
                        visible: node.visible,
                        width: node.globalDrawBounds.width,
                        height: node.globalDrawBounds.height,
                        x: node.globalDrawBounds.x,
                        y: node.globalDrawBounds.y,
                        opacity: node.opacity,
                    })

                    // console.log('--------------- base64 ---------------', base64.substr(0, 50));
                    elementObject = { element: resp, assets: assets }
                    // return resp;
                })
                .catch((error) => {
                    console.log(error)
                })

            // node.visible = nodeVisible
            // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
            // node.strokeEnabled = resp.strokeEnabled
            if (node.shadow) {
                elemShadow.visible =
                    resp.shadow && resp.shadow.visible === true ? true : false
                node.shadow = elemShadow
            }
            // }
        } else {
            elementObject = { element: resp, assets: assets }
        }

        return elementObject
    },
    extractGroupAttributes: async function(node, assetsList) {
        // ANCHOR extractGroupAttributes
        // console.log(
        //     '--------------- EXTRACT GROUP ---------------',
        //     node.name,
        //     node.guid,
        //     elemSign,
        //     artboardChildren,
        //     artboardChildren[node.guid]
        // )
        let elementObject

        let resp = {}
        let instanceName = _utils.getInstanceName(node)
        let stripedName = `${instanceName}.png`
        // let stripedName = `${_utils
        //     .stripChar(_utils.getCleanName(node.name))
        //     .toLowerCase()}.png`

        resp.mask = node.mask ? true : false

        if (node.mask) {
            resp.fileName = stripedName
            resp.filePath = stripedName
        }

        if (node.markedForExport) {
            resp.markedForExport = node.markedForExport
            resp.fileName = stripedName
            resp.filePath = stripedName
        }

        // console.log('--------------- GROUP SAVE TEMP ---------------', node, node.globalBounds.width, node.globalBounds.height);
        // if (resp.filePath && resp.filePath !== '' && (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)) {
        if (
            (node.markedForExport && node.markedForExport === true) ||
            (resp.filePath &&
                resp.filePath !== '' &&
                (node.globalBounds.width > 0.99 ||
                    node.globalBounds.height > 0.99))
        ) {
            // stripedName = this.checkAndRenameFileName(stripedName, assetsList)
            // resp.fileName = stripedName
            // resp.filePath = stripedName
            // const nodeVisible = node.visible;
            // if (node.visible === false) {
            //   node.visible = true;
            // }
            if (resp.fileName) {
                if (resp.fileName === '') {
                    resp.fileName = stripedName
                    resp.filePath = stripedName
                }
                const equals = resp.fileName === resp.filePath
                resp.fileName = this.checkAndRenameFileName(
                    resp.fileName,
                    assetsList
                )
                if (equals) {
                    resp.filePath = resp.fileName
                }
                stripedName = resp.fileName
            }
            await _storage
                .saveTempImage(node, `${node.guid}.png`)
                .then((base64) => {
                    // resp.base64 = base64;

                    let assets = []

                    assets.push({
                        element: 'Group',
                        type: 'image',
                        extension: 'png',
                        name: node.name,
                        guid: node.guid,
                        fileName: stripedName,
                        filePath: stripedName,
                        base64: base64,
                        visible: node.visible,
                        width: node.globalDrawBounds.width,
                        height: node.globalDrawBounds.height,
                        x: node.globalDrawBounds.x,
                        y: node.globalDrawBounds.y,
                        opacity: node.opacity,
                    })

                    // console.log('--------------- base64 ---------------', base64.substr(0, 50));
                    elementObject = { element: resp, assets: assets }
                    // return resp;
                })
                .catch((error) => {
                    console.log(error)
                })

            // node.visible = nodeVisible
        } else {
            let assets = []

            elementObject = { element: resp, assets: assets }
        }

        return elementObject
    },
    extractRepeatGridAttributes: async function(node, selection, assetsList) {
        // ANCHOR extractRepeatGridAttributes
        let elementObject

        let resp = {}
        let instanceName = _utils.getInstanceName(node)
        let stripedName = `${instanceName}.png`
        // let stripedName = `${_utils
        //     .stripChar(_utils.getCleanName(node.name))
        //     .toLowerCase()}.png`

        resp.numColumns = node.numColumns
        resp.numRows = node.numRows
        resp.paddingX = node.paddingX
        resp.paddingY = node.paddingY
        resp.cellSize = node.cellSize

        if (node.markedForExport) {
            resp.markedForExport = node.markedForExport
            resp.fileName = stripedName
            resp.filePath = stripedName
        }

        if (
            (node.markedForExport && node.markedForExport === true) ||
            (resp.filePath &&
                resp.filePath !== '' &&
                (node.globalBounds.width > 0.99 ||
                    node.globalBounds.height > 0.99))
        ) {
            // stripedName = this.checkAndRenameFileName(stripedName, assetsList)
            // resp.fileName = stripedName
            // resp.filePath = stripedName
            // const nodeVisible = node.visible;
            // if (node.visible === false) {
            //   node.visible = true;
            // }
            if (resp.fileName) {
                if (resp.fileName === '') {
                    resp.fileName = stripedName
                    resp.filePath = stripedName
                }
                const equals = resp.fileName === resp.filePath
                resp.fileName = this.checkAndRenameFileName(
                    resp.fileName,
                    assetsList
                )
                if (equals) {
                    resp.filePath = resp.fileName
                }
                stripedName = resp.fileName
            }
            await _storage
                .saveTempImage(node, `${node.guid}.png`)
                .then((base64) => {
                    // resp.base64 = base64;

                    let assets = []

                    assets.push({
                        element: 'RepeatGrid',
                        type: 'image',
                        extension: 'png',
                        name: node.name,
                        guid: node.guid,
                        fileName: stripedName,
                        filePath: stripedName,
                        base64: base64,
                        visible: node.visible,
                        width: node.globalDrawBounds.width,
                        height: node.globalDrawBounds.height,
                        x: node.globalDrawBounds.x,
                        y: node.globalDrawBounds.y,
                        opacity: node.opacity,
                    })

                    // console.log('--------------- base64 ---------------', base64.substr(0, 50));
                    elementObject = { element: resp, assets: assets }
                    // return resp;
                })
                .catch((error) => {
                    console.log(error)
                })

            // node.visible = nodeVisible
        } else {
            let assets = []

            elementObject = { element: resp, assets: assets }
        }

        return elementObject
    },
    extractArtboardAttributes: async function(node, selection, assetsList) {
        // ANCHOR extractArtboardAttributes
        let elementObject

        let pluginData = JSON.parse(node.pluginData)
        // console.log(
        //     '--------------- ARTBOARD ---------------',
        //     node.name,
        //     node.pluginData
        // )
        let resp = {}
        let instanceName = _utils.getInstanceName(node)
        let stripedName = `${instanceName}.png`
        // let stripedName = `${_utils
        //     .stripChar(_utils.getCleanName(node.name))
        //     .toLowerCase()}.png`

        resp.viewportHeight = pluginData.viewportHeight
        if (pluginData.base64) {
            if (pluginData.fillEnabled) {
                resp.fileName = stripedName
                resp.filePath = stripedName
            }
            // console.log('--------------- info ---------------', node.fill);
            // resp.fill = { a: 0, r: 255, g: 255, b: 255 }
            // resp.fill = null
            // resp.fillEnabled = false
        }
        // } else {
        //   resp.fill = pluginData.fill
        //   resp.fillEnabled = pluginData.fillEnabled
        // }
        resp.fill = pluginData.fill
        resp.fillType = pluginData.fillType
        resp.fillEnabled = pluginData.fillEnabled
        // if (node.fill instanceof Color) {
        //   resp.fill = new Color(node.fill).toRgba(true)
        //   resp.fillEnabled = node.fillEnabled
        // } else {
        //   if (node.fillEnabled) {
        //     resp.fileName = stripedName;
        //     resp.filePath = stripedName;
        //   }
        //   // console.log('--------------- info ---------------', node.fill);
        //   // resp.fill = { a: 0, r: 255, g: 255, b: 255 }
        //   resp.fill = null
        //   resp.fillEnabled = false
        // }

        if (node.markedForExport) {
            resp.markedForExport = node.markedForExport
            // resp.fileName = stripedName;
            // resp.filePath = stripedName;
        }

        if (resp.filePath && resp.filePath !== '') {
            stripedName = this.checkAndRenameFileName(stripedName, assetsList)
            resp.fileName = stripedName
            resp.filePath = stripedName

            // let faked = false

            // let fakeNode
            // const currentSelecion = selection.items;
            // if (!node.markedForExport && (node.fill instanceof RadialGradient || node.fill instanceof LinearGradient)) {

            //   // fakeNode = new Rectangle()
            //   // selection.items[0].addChild(fakeNode)
            //   selection.items = [node];
            //   _commands.duplicate();
            //   fakeNode = selection.items[0]

            //   fakeNode.children.forEach(nodeChildren => {
            //     nodeChildren.removeFromParent()
            //   })

            //   // fakeNode.width = node.globalBounds.width
            //   // fakeNode.height = node.globalBounds.height
            //   // fakeNode.fill = node.fill
            //   // fakeNode.moveInParentCoordinates(0, 0)
            //   faked = true
            // } else {
            //   fakeNode = node
            // }

            // console.log('--------------- info ---------------', faked, resp.filePath, resp.fileName);

            // await _storage.saveTempImage(fakeNode, `${fakeNode.guid}.png`)
            // await _storage.saveTempImage(node, `${node.guid}.png`)
            //   .then((base64) => {
            // resp.base64 = base64;

            let assets = []

            assets.push({
                element: 'Artboard',
                type: 'image',
                extension: 'png',
                name: node.name,
                guid: pluginData.guid,
                fileName: stripedName,
                filePath: stripedName,
                base64: pluginData.base64,
                visible: node.visible,
                width: node.globalDrawBounds.width,
                height: node.globalDrawBounds.height,
                x: node.globalDrawBounds.x,
                y: node.globalDrawBounds.y,
                opacity: node.opacity,
            })

            // console.log('--------------- base64 ---------------', base64.substr(0, 50));
            elementObject = { element: resp, assets: assets }
            // return resp;
            // })
            // .catch(error => {
            //   console.log(error)
            // })

            // if (faked) {
            //   fakeNode.removeFromParent()
            //   selection.items = currentSelecion
            // }
        } else {
            let assets = []

            elementObject = { element: resp, assets: assets }
        }

        return elementObject
    },
    extractEllipseAttributes: async function(node, assetsList) {
        // ANCHOR extractEllipseAttributes
        let elementObject
        // console.log('--------------- ELLIPSE ---------------', node.name)

        let resp = {}
        let instanceName = _utils.getInstanceName(node)
        let stripedName = `${instanceName}.png`
        // let stripedName = `${_utils
        //     .stripChar(_utils.getCleanName(node.name))
        //     .toLowerCase()}.png`
        // console.log('--------------- EXPORT ---------------', node.markedForExport)
        let fill
        if (node.fill instanceof Color) {
            resp.fillType = 'color'
            fill = new Color(node.fill).toRgba(true)
        } else if (node.fill instanceof ImageFill) {
            resp.fillType = 'image'
            // _storage.logObject(node, 'node');
            // _storage.logObject(node.fill, 'node fill');
            // console.log('--------------- FILL ---------------', node.fillEnabled);
            // console.log('--------------- FILL ---------------', node.fill.toString());
            const nodeFillString = node.fill.toString()
            let endIndex
            // let startIndex;
            if (nodeFillString.search('ImageFill') > -1) {
                resp.fileName = stripedName
                resp.filePath = stripedName
            } else {
                endIndex = nodeFillString.length - 1
                // startIndex = (nodeFillString.lastIndexOf('/') + 1);
                resp.fileName = stripedName
                resp.filePath = nodeFillString.substring(10, endIndex)
            }
            fill = { a: 0, r: 255, g: 255, b: 255 }
            // console.log('--------------- filename ---------------', resp.filePath);
            // console.log('--------------- filename ---------------', fileName, nodeFillString, nodeFillString.length, startIndex, endIndex);
        } else if (
            node.fill instanceof RadialGradient ||
            node.fill instanceof LinearGradient
        ) {
            resp.fillType = 'gradient'
            resp.fileName = stripedName
            resp.filePath = stripedName
        }
        // console.log('--------------- info ---------------', element.name, fill);
        if (fill) {
            resp.fill = fill
            resp.fillEnabled = node.fillEnabled
        } else {
            // if (node.fillEnabled) {
            //   resp.fileName = stripedName;
            //   resp.filePath = stripedName;
            // }
            // resp.fill = { a: 0, r: 255, g: 255, b: 255 }
            resp.fill = null
            resp.fillEnabled = false
        }
        resp.radiusX = node.radiusX
        resp.radiusY = node.radiusY
        resp.stroke = new Color(node.stroke).toRgba(true)
        resp.strokeWidth = node.strokeWidth
        resp.strokePosition = node.strokePosition
        resp.strokeEndCaps = node.strokeEndCaps
        resp.strokeEnabled = node.strokeEnabled ? node.strokeEnabled : false
        // resp.pathData = node.pathData
        resp.pathData = `path-data-${node.guid}`

        // TODO implementar no futuro o export e server
        let assets = []
        assets.push({
            element: 'Ellipse',
            type: 'vector',
            extension: 'svg',
            name: node.name,
            guid: node.guid,
            fileName: `${node.guid}.svg`,
            pathData: node.pathData,
            visible: node.visible,
            width: node.globalDrawBounds.width,
            height: node.globalDrawBounds.height,
            x: node.globalDrawBounds.x,
            y: node.globalDrawBounds.y,
            opacity: node.opacity,
        })

        if (node.shadow && node.shadow.visible) {
            resp.shadow = {
                x: node.shadow.x,
                y: node.shadow.y,
                blur: node.shadow.blur,
                color: new Color(node.shadow.color).toRgba(true),
                visible: node.shadow.visible,
            }
        }

        if (node.blur && node.blur.visible) {
            resp.fileName = stripedName
            resp.filePath = stripedName
            resp.blur = {
                blurAmount: node.blur.blurAmount,
                brightnessAmount: node.blur.brightnessAmount,
                fillOpacity: node.blur.fillOpacity,
                isBackgroundEffect: node.blur.isBackgroundEffect,
                visible: node.blur.visible,
            }
        }

        if (node.markedForExport) {
            resp.markedForExport = node.markedForExport
            // resp.fileName = stripedName;
            // resp.filePath = stripedName;
        }

        // if ((node.visible && (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)) || (resp.blur && resp.blur.visible)) {
        if (
            resp.filePath &&
            resp.filePath !== '' &&
            (node.globalBounds.width > 0.99 || node.globalBounds.height > 0.99)
        ) {
            // console.log('--------------- PATH SAVE TEMP ---------------', node);
            // const nodeVisible = node.visible;
            // if (node.visible === false) {
            //   node.visible = true;
            // }
            if (resp.fileName) {
                if (resp.fileName === '') {
                    resp.fileName = stripedName
                    resp.filePath = stripedName
                }
                const equals = resp.fileName === resp.filePath
                resp.fileName = this.checkAndRenameFileName(
                    resp.fileName,
                    assetsList
                )
                if (equals) {
                    resp.filePath = resp.fileName
                }
                stripedName = resp.fileName
            }

            let elemShadow
            // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
            if (node.globalBounds.width > 0 && node.globalBounds.height > 0) {
                node.strokeEnabled = false
            }
            if (node.shadow) {
                elemShadow = node.shadow
                elemShadow.visible = false
                node.shadow = elemShadow
            }
            // }
            await _storage
                .saveTempImage(node, `${node.guid}.png`)
                .then((base64) => {
                    // resp.base64 = base64;

                    assets.push({
                        element: 'Ellipse',
                        type: 'image',
                        extension: 'png',
                        name: node.name,
                        guid: node.guid,
                        fileName: stripedName,
                        filePath: resp.filePath ? resp.filePath : stripedName,
                        base64: base64,
                        visible: node.visible,
                        width: node.globalDrawBounds.width,
                        height: node.globalDrawBounds.height,
                        x: node.globalDrawBounds.x,
                        y: node.globalDrawBounds.y,
                        opacity: node.opacity,
                    })

                    // console.log('--------------- base64 ---------------', base64.substr(0, 50));
                    elementObject = { element: resp, assets: assets }
                    // return resp;
                })
                .catch((error) => {
                    console.log(error)
                })

            // node.visible = nodeVisible;
            // if (node.markedForExport === false || resp.fillType === 'gradient' || resp.fillType === 'image') {
            node.strokeEnabled = resp.strokeEnabled
            if (node.shadow) {
                elemShadow.visible =
                    resp.shadow && resp.shadow.visible === true ? true : false
                node.shadow = elemShadow
            }
            // }
        } else {
            elementObject = { element: resp, assets: assets }
        }

        return elementObject

        // let resp = {}

        // if (node.fill) {
        //   resp.fill = new Color(node.fill).toRgba(true)
        //   resp.fillEnabled = node.fillEnabled
        // } else {
        //   resp.fill = { a: 0, r: 255, g: 255, b: 255 }
        //   resp.fillEnabled = false
        // }
        // resp.stroke = new Color(node.stroke).toRgba(true)
        // resp.strokeWidth = node.strokeWidth
        // resp.strokeEnabled = (node.strokeEnabled) ? node.strokeEnabled : false
        // resp.radiusX = node.radiusX
        // resp.radiusY = node.radiusY

        // if (node.shadow && node.shadow.visible) {
        //   resp.shadow = {
        //     x: node.shadow.x,
        //     y: node.shadow.y,
        //     blur: node.shadow.blur,
        //     color: new Color(node.shadow.color).toRgba(true),
        //     visible: node.shadow.visible
        //   }
        // }

        // return resp
    },
    validadeElementToImport() {
        // ANCHOR validadeElementToImport
        let resp = {
            valid: true,
            message: '',
        }
        // resp.valid = this.checkDuplicatedNames(element.children)
        if (!resp.valid) {
            resp.message =
                'There are two elements with the same name in the same group.'
        }
        return resp
    },
    checkAndRenameFileName(fileName, assets) {
        let nova = true
        // console.log('--------------- START ---------------');
        Object.keys(assets).forEach((index) => {
            // console.log('--------------- FILE NAME CHECK ---------------', fileName, assets[index].fileName);
            if (assets[index].fileName === fileName) {
                nova = false
            }
        })
        // console.log('--------------- END ---------------');
        if (nova) {
            return fileName
        } else {
            return `${fileName.split('.png')[0]}-${_utils.guidSmall()}.png`
        }
    },
}
