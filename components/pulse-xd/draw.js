const {
    Artboard,
    ImageFill,
    Rectangle,
    Ellipse,
    Path,
    Line,
    Text,
    Color,
    Shadow,
    Blur,
    Group,
} = window.require('scenegraph')
var commands = window.require('commands')

module.exports = {
    applyImagefill(selection, base64) {
        const imageFill = new ImageFill(`data:image/jpeg;base64,${base64}`)
        selection.items[0].fill = imageFill
    },
    guid() {
        function s4() {
            return Math.floor((1 + Math.random()) * 0x10000)
                .toString(16)
                .substring(1)
        }
        return (
            s4() +
            s4() +
            '-' +
            s4() +
            '-' +
            s4() +
            '-' +
            s4() +
            '-' +
            s4() +
            s4() +
            s4()
        )
    },
    guidSmall() {
        function s4() {
            return Math.floor((1 + Math.random()) * 0x10000)
                .toString(16)
                .substring(1)
        }
        return s4() + s4()
    },
    getNodeType(node) {
        let resp
        if (node instanceof Rectangle) {
            resp = 'Box'
        } else if (node instanceof Group) {
            resp = 'Component'
        } else if (node instanceof Text) {
            resp = 'Text'
        } else if (node instanceof Artboard) {
            resp = 'Stage'
        } else if (node instanceof Ellipse) {
            resp = 'Ellipse'
        } else if (node instanceof Path) {
            resp = 'Path'
        }
        return resp
    },
    parseXdRgbaToCss(color) {
        return `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a / 255})`
    },
    box(selection, option, assets) {
        // ANCHOR box
        // console.log('--------------- BOX ---------------', parent, option)
        let box = new Rectangle()
        box.visible = option.visible
        box.name = option.name
        box.width = option.globalBounds.width
        box.height = option.globalBounds.height
        box.opacity = option.opacity
        if (
            (option.fillType === 'image' || option.fillType === 'gradient') &&
            option.filePath &&
            option.filePath !== '' &&
            assets &&
            assets.length > 0
        ) {
            let base64
            Object.keys(assets).forEach((index) => {
                // console.log('--------------- COMPARE ---------------', (assets[index].filePath === option.filePath), assets[index].filePath, option.filePath)
                if (assets[index].filePath === option.filePath) {
                    base64 = assets[index].base64
                }
            })
            const imageFill = new ImageFill(`data:image/png;base64,${base64}`)
            box.fill = imageFill
        } else {
            if ('fillEnabled' in option) {
                box.fillEnabled = option.fillEnabled
            }
            if ('fill' in option && option.fillType === 'color') {
                box.fill = new Color(this.parseXdRgbaToCss(option.fill))
            }
        }
        if ('strokeEnabled' in option) {
            box.strokeEnabled = option.strokeEnabled
        } else {
            box.strokeEnabled = false
        }
        if ('stroke' in option) {
            box.stroke = new Color(option.stroke)
        }
        if ('strokeWidth' in option) {
            box.strokeWidth = option.strokeWidth
        }
        if ('strokePosition' in option) {
            box.strokePosition = option.strokePosition
        }
        if ('strokeEndCaps' in option) {
            box.strokeEndCaps = option.strokeEndCaps
        }
        if ('markedForExport' in option) {
            box.markedForExport = option.markedForExport
        }
        if (option.shadow && option.shadow.visible) {
            let shadow = new Shadow()
            shadow.x = option.shadow.x
            shadow.y = option.shadow.y
            shadow.blur = option.shadow.blur
            shadow.color = new Color(option.shadow.color)
            shadow.visible = option.shadow.visible
            box.shadow = shadow
        }
        if (option.blur && option.blur.visible) {
            let blur = new Blur()
            blur.blurAmount = option.blur.blurAmount
            blur.brightnessAmount = option.blur.brightnessAmount
            blur.fillOpacity = option.blur.fillOpacity
            blur.isBackgroundEffect = option.blur.isBackgroundEffect
            blur.visible = option.blur.visible
            box.blur = blur
        }
        box.cornerRadii = {
            topLeft: option.cornerRadii.topLeft
                ? parseInt(option.cornerRadii.topLeft)
                : 0,
            topRight: option.cornerRadii.topRight
                ? parseInt(option.cornerRadii.topRight)
                : 0,
            bottomRight: option.cornerRadii.bottomRight
                ? parseInt(option.cornerRadii.bottomRight)
                : 0,
            bottomLeft: option.cornerRadii.bottomLeft
                ? parseInt(option.cornerRadii.bottomLeft)
                : 0,
        }
        // console.log('+++++++++++ PARENT +++++++++++', parent);
        // console.log('+++++++++++ BOX +++++++++++', box);
        selection.insertionParent.addChild(box)
        // console.log('+++++++++++ POS BOX +++++++++++', option.name, option.x, option.y);
        box.moveInParentCoordinates(option.x, option.y)
        if (option.rotation && option.rotation !== 0) {
            box.rotateAround(option.rotation, box.localCenterPoint)
        }
        // box.locked = option.locked
        return box
    },
    ellipse(selection, option, assets) {
        // ANCHOR ellipse
        // console.log('--------------- OPTION ON ELLIPSE ---------------', option);
        let ellipse = new Ellipse()
        ellipse.visible = option.visible
        ellipse.name = option.name
        // ellipse.width = option.width;
        // ellipse.height = option.height;
        ellipse.radiusX = option.radiusX
        ellipse.radiusY = option.radiusY
        ellipse.opacity = option.opacity
        // if ('fillEnabled' in option) {
        //   ellipse.fillEnabled = option.fillEnabled
        // }
        // if ('fill' in option) {
        //   ellipse.fill = new Color(this.parseXdRgbaToCss(option.fill))
        // }
        if (
            (option.fillType === 'image' || option.fillType === 'gradient') &&
            option.filePath &&
            option.filePath !== '' &&
            assets &&
            assets.length > 0
        ) {
            let base64
            Object.keys(assets).forEach((index) => {
                // console.log('--------------- COMPARE ---------------', (assets[index].filePath === option.filePath), assets[index].filePath, option.filePath)
                if (assets[index].filePath === option.filePath) {
                    base64 = assets[index].base64
                }
            })
            const imageFill = new ImageFill(`data:image/png;base64,${base64}`)
            ellipse.fill = imageFill
        } else {
            if ('fillEnabled' in option) {
                ellipse.fillEnabled = option.fillEnabled
            }
            if ('fill' in option && option.fillType === 'color') {
                ellipse.fill = new Color(this.parseXdRgbaToCss(option.fill))
            }
        }
        if ('strokeEnabled' in option) {
            ellipse.strokeEnabled = option.strokeEnabled
        } else {
            ellipse.strokeEnabled = false
        }
        if ('stroke' in option) {
            ellipse.stroke = new Color(option.stroke)
        }
        if ('strokeWidth' in option) {
            ellipse.strokeWidth = option.strokeWidth
        }
        if ('strokePosition' in option) {
            ellipse.strokePosition = option.strokePosition
        }
        if ('strokeEndCaps' in option) {
            ellipse.strokeEndCaps = option.strokeEndCaps
        }
        if ('markedForExport' in option) {
            ellipse.markedForExport = option.markedForExport
        }
        if (option.shadow && option.shadow.visible) {
            let shadow = new Shadow()
            shadow.x = option.shadow.x
            shadow.y = option.shadow.y
            shadow.blur = option.shadow.blur
            shadow.color = new Color(option.shadow.color)
            shadow.visible = option.shadow.visible
            ellipse.shadow = shadow
        }
        if (option.blur && option.blur.visible) {
            let blur = new Blur()
            blur.blurAmount = option.blur.blurAmount
            blur.brightnessAmount = option.blur.brightnessAmount
            blur.fillOpacity = option.blur.fillOpacity
            blur.isBackgroundEffect = option.blur.isBackgroundEffect
            blur.visible = option.blur.visible
            ellipse.blur = blur
        }
        selection.insertionParent.addChild(ellipse)
        ellipse.moveInParentCoordinates(option.x, option.y)
        if (option.rotation && option.rotation !== 0) {
            ellipse.rotateAround(option.rotation, ellipse.localCenterPoint)
        }
        // ellipse.locked = option.locked
        return ellipse
    },
    path(selection, option, assets) {
        // ANCHOR path
        // console.log('--------------- OPTION ON PATH ---------------', option);
        let pathElement = new Path()
        pathElement.visible = option.visible
        pathElement.name = option.name
        pathElement.width = option.globalBounds.width
        pathElement.height = option.globalBounds.height
        pathElement.pathData = option.pathData
        pathElement.opacity = option.opacity

        if (
            (option.fillType === 'image' || option.fillType === 'gradient') &&
            option.filePath &&
            option.filePath !== '' &&
            assets &&
            assets.length > 0
        ) {
            let base64
            Object.keys(assets).forEach((index) => {
                // console.log('--------------- COMPARE ---------------', (assets[index].filePath === option.filePath), assets[index].filePath, option.filePath)
                if (assets[index].filePath === option.filePath) {
                    base64 = assets[index].base64
                }
            })
            const imageFill = new ImageFill(`data:image/png;base64,${base64}`)
            pathElement.fill = imageFill
        } else {
            if ('fillEnabled' in option) {
                pathElement.fillEnabled = option.fillEnabled
            }
            if ('fill' in option && option.fillType === 'color') {
                pathElement.fill = new Color(this.parseXdRgbaToCss(option.fill))
            }
        }
        if ('strokeEnabled' in option) {
            pathElement.strokeEnabled = option.strokeEnabled
        } else {
            pathElement.strokeEnabled = false
        }
        if ('stroke' in option) {
            pathElement.stroke = new Color(option.stroke)
        }
        if ('strokeWidth' in option) {
            pathElement.strokeWidth = option.strokeWidth
        }
        if ('strokePosition' in option) {
            pathElement.strokePosition = option.strokePosition
        }
        if ('strokeEndCaps' in option) {
            pathElement.strokeEndCaps = option.strokeEndCaps
        }
        if ('markedForExport' in option) {
            pathElement.markedForExport = option.markedForExport
        }
        if (option.shadow && option.shadow.visible) {
            let shadow = new Shadow()
            shadow.x = option.shadow.x
            shadow.y = option.shadow.y
            shadow.blur = option.shadow.blur
            shadow.color = new Color(option.shadow.color)
            shadow.visible = option.shadow.visible
            pathElement.shadow = shadow
        }
        if (option.blur && option.blur.visible) {
            let blur = new Blur()
            blur.blurAmount = option.blur.blurAmount
            blur.brightnessAmount = option.blur.brightnessAmount
            blur.fillOpacity = option.blur.fillOpacity
            blur.isBackgroundEffect = option.blur.isBackgroundEffect
            blur.visible = option.blur.visible
            pathElement.blur = blur
        }
        selection.insertionParent.addChild(pathElement)
        pathElement.moveInParentCoordinates(
            option.x + option.localBounds.x * -1,
            option.y + option.localBounds.y * -1
        )
        if (option.rotation && option.rotation !== 0) {
            pathElement.rotateAround(
                option.rotation,
                pathElement.localCenterPoint
            )
        }
        // pathElement.locked = option.locked
        return pathElement
    },
    line(selection, option) {
        // ANCHOR line
        // console.log('--------------- OPTION ON LINE ---------------', option);
        let lineElement = new Line()
        lineElement.visible = option.visible
        lineElement.name = option.name
        lineElement.width = option.globalBounds.width
        lineElement.height = option.globalBounds.height
        // lineElement.pathData = option.pathData
        lineElement.setStartEnd(
            option.start.x,
            option.start.y,
            option.end.x,
            option.end.y
        )
        lineElement.opacity = option.opacity
        if ('strokeEnabled' in option) {
            lineElement.strokeEnabled = option.strokeEnabled
        } else {
            lineElement.strokeEnabled = false
        }
        if ('stroke' in option) {
            lineElement.stroke = new Color(option.stroke)
        }
        if ('strokeWidth' in option) {
            lineElement.strokeWidth = option.strokeWidth
        }
        if ('strokePosition' in option) {
            lineElement.strokePosition = option.strokePosition
        }
        if ('strokeEndCaps' in option) {
            lineElement.strokeEndCaps = option.strokeEndCaps
        }
        if ('markedForExport' in option) {
            lineElement.markedForExport = option.markedForExport
        }
        if (option.shadow && option.shadow.visible) {
            let shadow = new Shadow()
            shadow.x = option.shadow.x
            shadow.y = option.shadow.y
            shadow.blur = option.shadow.blur
            shadow.color = new Color(option.shadow.color)
            shadow.visible = option.shadow.visible
            lineElement.shadow = shadow
        }
        if (option.blur && option.blur.visible) {
            let blur = new Blur()
            blur.blurAmount = option.blur.blurAmount
            blur.brightnessAmount = option.blur.brightnessAmount
            blur.fillOpacity = option.blur.fillOpacity
            blur.isBackgroundEffect = option.blur.isBackgroundEffect
            blur.visible = option.blur.visible
            lineElement.blur = blur
        }
        selection.insertionParent.addChild(lineElement)
        lineElement.moveInParentCoordinates(
            option.x + option.localBounds.x * -1,
            option.y + option.localBounds.y * -1
        )
        if (option.rotation && option.rotation !== 0) {
            lineElement.rotateAround(
                option.rotation,
                lineElement.localCenterPoint
            )
        }
        // lineElement.locked = option.locked
        return lineElement
    },
    text(selection, option) {
        // ANCHOR text
        // console.log('--------------- OPTION ON TEXT ---------------', option)
        let txt = new Text()
        txt.visible = option.visible
        txt.name = option.name
        txt.text = option.text
        txt.charSpacing = option.charSpacing
        txt.underline = option.underline
        txt.flipY = option.flipY
        txt.lineSpacing = option.lineSpacing
        txt.paragraphSpacing = option.paragraphSpacing
        txt.opacity = option.opacity
        if ('strokeEnabled' in option) {
            txt.strokeEnabled = option.strokeEnabled
        } else {
            txt.strokeEnabled = false
        }
        if ('stroke' in option) {
            txt.stroke = new Color(option.stroke)
        }
        if ('strokeWidth' in option) {
            txt.strokeWidth = option.strokeWidth
        }
        if ('strokeEndCaps' in option) {
            txt.strokeEndCaps = option.strokeEndCaps
        }
        if ('markedForExport' in option) {
            txt.markedForExport = option.markedForExport
        }
        if (option.shadow && option.shadow.visible) {
            let shadow = new Shadow()
            shadow.x = option.shadow.x
            shadow.y = option.shadow.y
            shadow.blur = option.shadow.blur
            shadow.color = new Color(option.shadow.color)
            shadow.visible = option.shadow.visible
            txt.shadow = shadow
        }
        if (option.textAlign === 'left') {
            txt.textAlign = Text.ALIGN_LEFT
        } else if (option.textAlign === 'right') {
            txt.textAlign = Text.ALIGN_RIGHT
        } else if (option.textAlign === 'center') {
            txt.textAlign = Text.ALIGN_CENTER
        } else {
            txt.textAlign = Text.ALIGN_LEFT
        }
        Object.keys(option.styleRanges).forEach((index) => {
            option.styleRanges[index].fontFamily =
                option.styleRanges[index].originalFontFamily
            option.styleRanges[index].fill = new Color(
                this.parseXdRgbaToCss(option.styleRanges[index].fill)
            )
            option.styleRanges[index].fontSize = parseInt(
                option.styleRanges[index].fontSize
            )
        })
        txt.styleRanges = option.styleRanges

        // console.log('--------------- TEXT SIZE ---------------', txt);

        selection.insertionParent.addChild(txt)
        if (option.areaBox) {
            txt.moveInParentCoordinates(
                option.x + option.alt.localBounds.x * -1,
                option.y + option.alt.localBounds.y * -1
            )
        } else {
            txt.moveInParentCoordinates(
                option.x + option.localBounds.x * -1,
                option.y + option.localBounds.y * -1
            )
        }
        if (option.areaBox) {
            txt.areaBox = option.areaBox
            txt.moveInParentCoordinates(option.alt.localBounds.x, 0)
            txt.width = option.areaBox.width
            txt.height = option.areaBox.height
        }
        if (option.rotation && option.rotation !== 0) {
            txt.rotateAround(option.rotation, txt.localCenterPoint)
        }
        // txt.locked = option.locked
        return txt
    },
    align() {
        commands.alignHorizontalCenter()
        commands.alignVerticalCenter()
    },
    group(selection, elements, option) {
        // ANCHOR group
        // console.log('--------------- OPTION ON GROUP ---------------', option)
        // console.log('+++++++++++ ELEMENTS TO GROUP - selection.insertionParent +++++++++++', selection.insertionParent);
        // console.log('+++++++++++ ELEMENTS TO GROUP +++++++++++', elements);
        selection.items = elements
        if (option.mask && option.mask === true) {
            commands.createMaskGroup()
        } else {
            commands.group()
        }

        var group = selection.items[0]
        // console.log('+++++++++++ CREATED GROUP +++++++++++', group);
        group.name = option.name
        group.visible = option.visible
        group.opacity = option.opacity
        if ('markedForExport' in option) {
            group.markedForExport = option.markedForExport
        }
        group.moveInParentCoordinates(option.x, option.y)
        if (option.rotation && option.rotation !== 0) {
            group.rotateAround(option.rotation, group.localCenterPoint)
        }
        // selection.insertionParent.addChild(group)
        // group.placeInParentCoordinates({ x: option.x, y: option.y }, { x: 0, y: 0 })
        // group.locked = option.locked
        return group
    },
    artboard(root, elements, option) {
        // ANCHOR artboard
        // artboard(root, elements, option) {
        let stage = new Artboard()
        stage.name = option.name
        stage.width = option.globalBounds.width
        stage.height = option.globalBounds.height
        stage.viewportHeight = option.viewportHeight
        if ('fillEnabled' in option) {
            stage.fillEnabled = option.fillEnabled
        }
        if ('fill' in option && option.fill && option.fillType === 'color') {
            stage.fill = new Color(this.parseXdRgbaToCss(option.fill))
        } else {
            stage.fill = new Color('white')
        }
        if ('markedForExport' in option) {
            stage.markedForExport = option.markedForExport
        }
        if (elements && elements.length > 0) {
            Object.keys(elements).forEach((index) => {
                stage.addChild(elements[index], index)
            })
        }
        // if (root.children && root.children.length > 0) {
        // root.addChildAfter(stage, root.children[0])
        // } else {
        // root.addChild(stage, root.children.length-1)
        root.addChild(stage, 0)
        // }
        // stage.moveInParentCoordinates(option.x, option.y)
        stage.moveInParentCoordinates(-1000, 0)
        return stage
    },
    instanceOf(element, elementType) {
        if (elementType === 'group') {
            return element instanceof Group
        } else if (elementType === 'artboard') {
            return element instanceof Artboard
        }
        return false
    },
    // ANCHOR drawComponent
    drawComponent: async function (component, root, parent, selection, assets) {

        // console.log('+++++++++++ SELECTION +++++++++++', selection.insertionParent);


        // console.log(
        //     '--------------- drawComponent ---------------',
        //     component.name
        // )
        // let parent = selection.items[0]
        let stageSelected = false
        let elements = []
        if (!parent) {
            let optionArtboard
            if (component.props.xd.type === 'Artboard') {
                optionArtboard = this.componentToArtboard(component)
            } else {
                optionArtboard = {
                    globalBounds: {
                        width: component.props.xd.globalBounds.width,
                        height: component.props.xd.globalBounds.height,
                    },
                    viewportHeight: 1080,
                    fillEnabled: true,
                    name: component.name,
                }
            }
            parent = this.artboard(root, [], optionArtboard)

            // selection.items = [parent]

        } else {

            // selection.items = [parent]

            if (component.props.xd.type === 'Artboard') {
                const option = {
                    name: component.name,
                    locked: component.props.xd.locked,
                    rotation: component.props.xd.rotation,
                    visible: component.props.xd.visible,
                    opacity: component.props.xd.opacity,
                    boundsInParent: component.props.xd.boundsInParent,
                    localBounds: component.props.xd.localBounds,
                    globalBounds: component.props.xd.globalBounds,
                    globalDrawBounds: component.props.xd.globalDrawBounds,
                    topLeftInParent: component.props.xd.topLeftInParent,
                    translation: component.props.xd.translation,
                    localCenterPoint: component.props.xd.localCenterPoint,
                    fileName: component.props.xd.fileName,
                    filePath: component.props.xd.filePath,
                    fillType: component.props.xd.fillType,
                    fill: component.props.xd.fill,
                    fillEnabled: component.props.xd.fillEnabled,
                    strokeWidth: 1,
                    strokePosition: 'inside',
                    strokeEndCaps: 'butt',
                    strokeEnabled: false,
                    shadow: {
                        visible: false,
                    },
                    cornerRadii: {
                        topLeft: 0,
                        topRight: 0,
                        bottomLeft: 0,
                        bottomRight: 0,
                    },
                    x: 0,
                    y: 0,
                }
                elements.push(this.box(selection, option, assets))
            }
            stageSelected = true
        }

        let childrenComp = []
        Object.keys(component.children).forEach((index) => {
            childrenComp.push(component.children[index])
        })
        childrenComp.sort((a, b) =>
            a.layerOrder > b.layerOrder
                ? 1
                : b.layerOrder > a.layerOrder
                    ? -1
                    : 0
        )

        Object.keys(childrenComp).forEach((index) => {
            // console.log('--------------- DRAW ITEM ---------------', childrenComp[index]);
            // console.log(
            //     '--------------- B ---------------',
            //     childrenComp[index].name
            // )
            if (childrenComp[index].type === 'Component') {
                // console.log('--------------- OBJECT KEYS ---------------', children[index]);
                let children
                if (
                    childrenComp[index].children &&
                    childrenComp[index].children.length > 0
                ) {
                    // console.log('--------------- INSIDE CHILDREN OF CHILDRE ---------------', childrenComp[index].name, childrenComp[index].props.x, childrenComp[index].props.y)
                    children = this.drawComponent(
                        childrenComp[index],
                        root,
                        parent,
                        selection,
                        assets
                    )
                    elements.push(children)
                }
                // console.log('--------------- APOS RECUR ---------------', children);
            } else if (childrenComp[index].type === 'Box') {
                const option = this.componentToBox(childrenComp[index])
                elements.push(this.box(selection, option, assets))
            } else if (childrenComp[index].type === 'Ellipse') {
                const option = this.componentToEllipse(childrenComp[index])
                elements.push(this.ellipse(selection, option, assets))
            } else if (
                childrenComp[index].type === 'Path' ||
                childrenComp[index].type === 'BooleanGroup'
            ) {
                const option = this.componentToPath(childrenComp[index])
                elements.push(this.path(selection, option, assets))
            } else if (childrenComp[index].type === 'Line') {
                const option = this.componentToLine(childrenComp[index])
                elements.push(this.line(selection, option))
            } else if (
                childrenComp[index].type === 'Text' ||
                childrenComp[index].type === 'TextArea'
            ) {
                const option = this.componentToText(childrenComp[index])
                elements.push(this.text(selection, option))
            }
        })
        // console.log('--------------- BEFORE GROUP ---------------', elements, component.name);
        // Só chega aqui Component, então apenas os Components que são Artboards em "props.xd.type"
        // são tratados diferente, os demais (Group, RepeatGrid e SymbolInstance) são tratados
        // da mesma forma.
        // console.log('+++++++++++ component.props.xd.type +++++++++++', component.props.xd.type);
        if (component.props.xd.type !== 'Artboard') {
            const option = this.componentToGroup(component)
            const group = this.group(selection, elements, option)
            return group
        } else {
            if (stageSelected) {
                selection.items = elements
                commands.group()
            }
            return parent
        }
    },
    logObject(object, description) {
        let output = ''
        var tag = ''
        var value
        // var value2

        if (description != null) {
            tag = description
        } else {
            tag = object ? object.constructor.name : 'Object'
        }

        for (var property in object) {
            value = object[property]

            if (value === '[object Object]') {
                output += ' ' + property + ': {\n'

                for (var property2 in value) {
                    // value2 = value[property2]
                    output += '\t' + property2 + ':' + value[property2] + '\n'
                }

                output += ' }\n'
            } else {
                output += ' ' + property + ':' + object[property] + '\n'
            }
        }

        console.log(`${tag} {\n${output}}`)
    },
    componentToOption(comp) {
        let resp = {}
        resp.name = comp.props.name
        resp.instanceName = comp.instanceName
        resp.type = comp.type
        resp.subType = comp.subType
        if (comp._id) {
            resp._id = comp._id
        }
        if (comp.props && comp.props.xd) {
            resp = Object.assign(resp, comp.props.xd)
            // resp = Object.assign(resp, this.propsToOption(comp.props, comp.type, comp.name))
        }

        return resp
    },
    componentToArtboard(comp) {
        let element = {}
        // element.width = 100
        // element.height = 100
        // element.x = 0
        // element.y = 0
        // element.backgroundColor = '#FFFFFF'
        element = Object.assign(element, this.componentToOption(comp))
        return element
    },
    componentToBox(comp) {
        let element = {}
        // element.width = 50
        // element.height = 50
        // element.x = 0
        // element.y = 0
        // element.backgroundColor = '#FFFFFF'
        element = Object.assign(element, this.componentToOption(comp))
        return element
    },
    componentToEllipse(comp) {
        let element = {}
        // element.width = 50
        // element.height = 50
        // element.radiusX = 25
        // element.radiusY = 25
        // element.x = 0
        // element.y = 0
        // element.backgroundColor = '#FFFFFF'
        element = Object.assign(element, this.componentToOption(comp))
        return element
    },
    componentToPath(comp) {
        let element = {}
        // element.width = 50
        // element.height = 50
        // element.x = 0
        // element.y = 0
        // element.backgroundColor = '#FFFFFF'
        element = Object.assign(element, this.componentToOption(comp))
        return element
    },
    componentToLine(comp) {
        let element = {}
        // element.width = 50
        // element.height = 50
        // element.x = 0
        // element.y = 0
        // element.backgroundColor = '#FFFFFF'
        element = Object.assign(element, this.componentToOption(comp))
        return element
    },
    componentToText(comp) {
        let element = {}
        // element.x = 0
        // element.y = 0
        element = Object.assign(element, this.componentToOption(comp))
        return element
    },
    componentToGroup(comp) {
        let element = {}
        // element.x = 0
        // element.y = 0
        element = Object.assign(element, this.componentToOption(comp))
        return element
    },
    propsToOption(props, type, name) {
        // console.log('--------------- TYPE ---------------', type, name)
        // console.log('--------------- TYPE ---------------', type, name)
        // console.log('--------------- TYPE ---------------', type, name)
        // console.log('--------------- TYPE ---------------', type, name)
        // console.log('--------------- TYPE ---------------', type, name)
        // console.log('--------------- TYPE ---------------', type, name)
        let resp = {}
        resp.visible = true
        Object.keys(props).forEach((index) => {
            let value = props[index]
            if (type === 'Component') {
                // console.log('--------------- PROPS TO OPTION A ---------------', value, index)
            }
            if (index === 'width') {
                if (value === 'auto') {
                    value = '10px'
                }
                resp.width = this.parsePxToNumber(value).value
            } else if (index === 'height') {
                if (value === 'auto') {
                    value = '10px'
                }
                resp.height = this.parsePxToNumber(value).value
            } else if (index === 'x') {
                resp.x = parseFloat(value)
            } else if (index === 'y') {
                resp.y = parseFloat(value)
            } else if (index === 'xdLocalBoundsX') {
                resp.xdLocalBoundsX = parseFloat(value)
            } else if (index === 'xdLocalBoundsY') {
                resp.xdLocalBoundsY = parseFloat(value)
            } else if (index === 'backgroundColor') {
                resp.backgroundColor = value
            } else if (index === 'fill') {
                resp.fill = value
            } else if (index === 'xdBackgroundImage') {
                resp.filePath = value
            } else if (index === 'borderBottomLeftRadius') {
                resp.borderBottomLeftRadius = this.parsePxToNumber(value).value
            } else if (index === 'borderBottomRightRadius') {
                resp.borderBottomRightRadius = this.parsePxToNumber(value).value
            } else if (index === 'borderTopLeftRadius') {
                resp.borderTopLeftRadius = this.parsePxToNumber(value).value
            } else if (index === 'borderTopRightRadius') {
                resp.borderTopRightRadius = this.parsePxToNumber(value).value
            } else if (index === 'text') {
                resp.text = value
            } else if (index === 'xdAreaBoxWidth') {
                resp.xdAreaBoxWidth = parseFloat(value)
            } else if (index === 'xdAreaBoxHeight') {
                resp.xdAreaBoxHeight = parseFloat(value)
            } else if (index === 'textAlign') {
                resp.textAlign = value
            } else if (index === 'fontSize') {
                resp.fontSize = this.parsePxToNumber(value).value
            } else if (index === 'fontStyle') {
                resp.fontStyle = value
            } else if (index === 'fontFamily') {
                resp.fontFamily = value
            } else if (index === 'textAlign') {
                resp.textAlign = value
            } else if (index === 'color') {
                resp.color = value
            } else if (index === 'opacity') {
                resp.opacity = value
            } else if (index === 'xdRadiusX') {
                resp.radiusX = value
            } else if (index === 'xdRadiusY') {
                resp.radiusY = value
            } else if (index === 'pathData') {
                resp.pathData = value
            } else if (index === 'visible') {
                resp.visible = value
            }
        })
        resp = Object.assign(resp, this.resumeBorder(props))
        resp = Object.assign(resp, this.resumeShadowToXd(props))
        return resp
    },
    resumeBorder(props) {
        let resp = {}
        resp.strokeEnabled = false
        Object.keys(props).forEach((index) => {
            let value = props[index]
            if (index === 'borderBottomStyle' && value === 'solid') {
                Object.keys(props).forEach((i) => {
                    let nValue = props[i]
                    if (i === 'borderBottomColor') {
                        resp.stroke = nValue
                    } else if (i === 'borderBottomWidth') {
                        resp.strokeWidth = parseInt(nValue)
                    }
                })
                resp.strokeEnabled = true
            } else if (index === 'borderLeftStyle' && value === 'solid') {
                Object.keys(props).forEach((i) => {
                    let nValue = props[i]
                    if (i === 'borderLeftColor') {
                        resp.stroke = nValue
                    } else if (i === 'borderLefWidth') {
                        resp.strokeWidth = parseInt(nValue)
                    }
                })
                resp.strokeEnabled = true
            } else if (index === 'borderRightStyle' && value === 'solid') {
                Object.keys(props).forEach((i) => {
                    let nValue = props[i]
                    if (i === 'borderRightColor') {
                        resp.stroke = nValue
                    } else if (i === 'borderRightWidth') {
                        resp.strokeWidth = parseInt(nValue)
                    }
                })
                resp.strokeEnabled = true
            } else if (index === 'borderTopStyle' && value === 'solid') {
                Object.keys(props).forEach((i) => {
                    let nValue = props[i]
                    if (i === 'borderTopColor') {
                        resp.stroke = nValue
                    } else if (i === 'borderTopWidth') {
                        resp.strokeWidth = parseInt(nValue)
                    }
                })
                resp.strokeEnabled = true
            } else if (index === 'strokeStyle' && value === 'solid') {
                Object.keys(props).forEach((i) => {
                    let nValue = props[i]
                    if (i === 'stroke') {
                        resp.stroke = nValue
                    } else if (i === 'strokeWidth') {
                        resp.strokeWidth = parseInt(nValue)
                    }
                })
                resp.strokeEnabled = true
            }
        })
        return resp
    },
    resumeShadowToXd(props) {
        let resp = {
            shadow: {},
        }

        Object.keys(props).forEach((index) => {
            let value = props[index]
            if (index === 'shadowHorizontalSize') {
                resp.shadow.x = this.parsePxToNumber(value).value
            } else if (index === 'shadowVerticalSize') {
                resp.shadow.y = this.parsePxToNumber(value).value
            } else if (index === 'shadowBlur') {
                resp.shadow.blur = this.parsePxToNumber(value).value
            } else if (index === 'shadowColor') {
                resp.shadow.color = value
            } else if (index === 'displayShadow') {
                resp.shadow.visible = value
            }
        })

        return resp
    },
    getTagFromName(name) {
        let resp = ''
        resp = resp.replace('-#', '#')
        if (name.search('#') > -1) {
            const typeSide = name.split('#')[1]
            resp = typeSide.split(' ')[0]
        }
        return resp
    },
    getCleanName(name) {
        let resp = name
        if (resp.search('@') > -1) {
            resp = resp.split('@')[0]
        } else if (resp.search('#') > -1) {
            resp = resp.split('#')[0]
        } else if (resp.search('$') > -1) {
            resp = resp.split('$')[0]
        }
        resp = resp.trim()
        // resp = resp.replace(' #', '#');
        // resp = resp.replace(' @', '@');
        // if (resp.search('#') > -1) {
        //   const tagSide = resp.split('#')[1];
        //   if (resp.split('#')[0].length === 0) {
        //     resp = tagSide.split(' ').join('');
        //   } else if (tagSide.search(' ') > -1) {
        //     resp = resp.replace(`#${tagSide} `, '');
        //   } else {
        //     resp = resp.replace(`#${tagSide}`, '');
        //   }
        // }
        // if (resp.search('@') > -1) {
        //   const typeSide = resp.split('@')[1];
        //   if (resp.split('@')[0].length === 0) {
        //     resp = typeSide.split(' ').join('');
        //   } else if (typeSide.search(' ') > -1) {
        //     resp = resp.replace(`@${typeSide} `, '');
        //   } else {
        //     resp = resp.replace(`@${typeSide}`, '');
        //   }
        // }
        return resp
    },
    stripChar(value) {
        let resp = value.trim()
        const mapaAcentosHex = {
            a: /[\xE0-\xE6]/g,
            A: /[\xC0-\xC6]/g,
            e: /[\xE8-\xEB]/g,
            E: /[\xC8-\xCB]/g,
            i: /[\xEC-\xEF]/g,
            I: /[\xCC-\xCF]/g,
            o: /[\xF2-\xF6]/g,
            O: /[\xD2-\xD6]/g,
            u: /[\xF9-\xFC]/g,
            U: /[\xD9-\xDC]/g,
            c: /\xE7/g,
            C: /\xC7/g,
            n: /\xF1/g,
            N: /\xD1/g,
        }

        for (const letra in mapaAcentosHex) {
            const expressaoRegular = mapaAcentosHex[letra]
            resp = resp.replace(expressaoRegular, letra)
        }

        resp = resp.replace(/[^A-Za-z 0-9 -]/g, '')
        resp = resp
            .split(' ')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('  ')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('   ')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('    ')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('     ')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('      ')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('_')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('__')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('___')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('--')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('---')
            .join('-')
            .toLowerCase()
        resp = resp
            .split('----')
            .join('-')
            .toLowerCase()
        resp = resp.replace(/--/g, '-')
        resp = resp.replace(/---/g, '-')
        resp = resp.replace(/----/g, '-')
        resp = resp
            .split('.')
            .join('')
            .toLowerCase()
        resp = resp
            .split(',')
            .join('')
            .toLowerCase()
        resp = resp
            .split('?')
            .join('')
            .toLowerCase()
        resp = resp
            .split('!')
            .join('')
            .toLowerCase()
        resp = resp
            .split('#')
            .join('')
            .toLowerCase()
        resp = resp
            .split('$')
            .join('')
            .toLowerCase()
        resp = resp
            .split('%')
            .join('')
            .toLowerCase()
        resp = resp
            .split('^')
            .join('')
            .toLowerCase()
        resp = resp
            .split('&')
            .join('')
            .toLowerCase()
        resp = resp
            .split('*')
            .join('')
            .toLowerCase()
        resp = resp
            .split('(')
            .join('')
            .toLowerCase()
        resp = resp
            .split(')')
            .join('')
            .toLowerCase()
        resp = resp
            .split('[')
            .join('')
            .toLowerCase()
        resp = resp
            .split(']')
            .join('')
            .toLowerCase()
        resp = resp
            .split('+')
            .join('')
            .toLowerCase()
        resp = resp
            .split('=')
            .join('')
            .toLowerCase()
        resp = resp
            .split('"')
            .join('')
            .toLowerCase()
        resp = resp
            .split('~')
            .join('')
            .toLowerCase()
        resp = resp
            .split('`')
            .join('')
            .toLowerCase()
        resp = resp
            .split(':')
            .join('')
            .toLowerCase()
        resp = resp
            .split(';')
            .join('')
            .toLowerCase()
        resp = resp
            .split('<')
            .join('')
            .toLowerCase()
        resp = resp
            .split('>')
            .join('')
            .toLowerCase()
        resp = resp
            .split('ä')
            .join('')
            .toLowerCase()
        resp = resp
            .split('Ä')
            .join('')
            .toLowerCase()
        resp = resp
            .split('ç')
            .join('')
            .toLowerCase()
        resp = resp
            .split('Ç')
            .join('')
            .toLowerCase()
        resp = resp
            .split('é')
            .join('')
            .toLowerCase()
        resp = resp
            .split('É')
            .join('')
            .toLowerCase()
        resp = resp
            .split('ê')
            .join('')
            .toLowerCase()
        resp = resp
            .split('ö')
            .join('')
            .toLowerCase()
        resp = resp
            .split('Ö')
            .join('')
            .toLowerCase()
        resp = resp
            .split('Ð')
            .join('')
            .toLowerCase()
        resp = resp
            .split('þ')
            .join('')
            .toLowerCase()
        resp = resp
            .split('ú')
            .join('')
            .toLowerCase()
        resp = resp
            .split('Ú')
            .join('')
            .toLowerCase()
        resp = resp
            .split('/')
            .join('')
            .toLowerCase()
        resp = resp
            .split('\\')
            .join('')
            .toLowerCase()

        const firstChar = resp.charAt(0)
        if (resp === '') {
            resp = `x${this.guidSmall()}`
        } else if (firstChar === '-') {
            resp = `x${resp}`
        } else if (parseFloat(firstChar) <= 9 && parseFloat(firstChar) >= 0) {
            resp = `x${resp}`
        }

        return resp
    },
    parsePxToNumber(value) {
        // console.log('--------------- PARSE PX TO NUMBER ---------------', value);
        let resp = {}
        if (value.search('px') > -1) {
            resp.value = parseInt(value.split('px')[0])
            resp.type = 'px'
            return resp
        } else if (value.search('%') > -1) {
            resp.value = parseInt(value.split('%')[0])
            resp.type = '%'
            return resp
        } else if (value.search('flex') > -1) {
            resp.value = parseInt(value.split('-')[1])
            resp.type = 'flex'
            return resp
        } else {
            if (
                value === 'auto' ||
                value === 'fit-content' ||
                value === 'inherit' ||
                value === 'initial' ||
                value === 'max-content' ||
                value === 'min-content' ||
                value === 'unset'
            ) {
                resp.value = -1
                resp.type = value
                return resp
            } else {
                resp.value = parseInt(value)
                resp.type = 'none'
                return resp
            }
        }
    },
}
