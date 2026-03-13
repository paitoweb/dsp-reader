/* eslint-disable require-atomic-updates */
const {
    // Artboard,
    ImageFill,
    LinearGradient,
    RadialGradient,
    Rectangle,
    // Polygon,
    // Ellipse,
    // Path,
    Text,
    // Line,
    Color,
    // BooleanGroup,
    // Group,
    RepeatGrid,
    SymbolInstance,
} = window.require('scenegraph')
// const { editDocument } = require('application')
const _commands = window.require('commands')
const _storage = require('./storage')
const _utils = require('./utils')
module.exports = {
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
    setPluginData(pluginData, data) {
        // if (pluginData) {
        //   if (pluginData._id) {
        //     if (pluginData._id === '') {
        //       pluginData._id = `x${this.guidSmall()}`;
        //     }
        //   } else {
        //     pluginData._id = `x${this.guidSmall()}`;
        //   }
        // } else {
        //   pluginData = { _id: `x${this.guidSmall()}` }
        // }
        if (!pluginData) {
            pluginData = {}
        }
        pluginData = Object.assign({}, pluginData, data)
        return pluginData
    },
    detectBasicComponentCurrentState(elem, type) {
        let currentState = ''
        if (type.toLowerCase() === 'button' || type.toLowerCase() === 'link') {
            currentState = this.detectButtonCurrentState(elem)
        } else if (type.toLowerCase() === 'checkbox') {
            currentState = this.detectCheckboxCurrentState(elem)
        } else if (type.toLowerCase() === 'radio') {
            currentState = this.detectRadioCurrentState(elem)
        } else if (type.toLowerCase() === 'textinput') {
            currentState = this.detectTextInputCurrentState(elem)
        }
        return currentState
    },
    detectButtonCurrentState(elem) {
        let currentState = 'Default'
        elem.children.forEach((child) => {
            if (
                child.name.toLowerCase().search('#hover') > -1 &&
                child.visible === true
            ) {
                currentState = 'Hover'
            } else if (
                child.name.toLowerCase().search('#active') > -1 &&
                child.visible === true
            ) {
                currentState = 'Active'
            }
        })
        return currentState
    },
    detectCheckboxCurrentState(elem) {
        let currentState = 'Default'
        elem.children.forEach((child) => {
            if (
                child.name.toLowerCase().search('#hover') > -1 &&
                child.visible === true
            ) {
                currentState = 'Hover'
            } else if (
                child.name.toLowerCase().search('#checked') > -1 &&
                child.visible === true
            ) {
                currentState = 'Checked'
            }
        })
        return currentState
    },
    detectRadioCurrentState(elem) {
        let currentState = 'Default'
        elem.children.forEach((child) => {
            if (
                child.name.toLowerCase().search('#hover') > -1 &&
                child.visible === true
            ) {
                currentState = 'Hover'
            } else if (
                child.name.toLowerCase().search('#checked') > -1 &&
                child.visible === true
            ) {
                currentState = 'Checked'
            }
        })
        return currentState
    },
    detectTextInputCurrentState(elem) {
        let currentState = 'Placeholder'
        elem.children.forEach((child) => {
            if (
                child.name.toLowerCase().search('#value') > -1 &&
                child.visible === true
            ) {
                currentState = 'Value'
            }
        })
        return currentState
    },
    getBasicComponentType(elem) {
        let resp = ''
        if (elem.name.toLowerCase().search('@textinput') > -1) {
            resp = 'textinput'
        } else if (elem.name.toLowerCase().search('@button') > -1) {
            resp = 'button'
        } else if (elem.name.toLowerCase().search('@link') > -1) {
            resp = 'link'
        } else if (elem.name.toLowerCase().search('@checkbox') > -1) {
            resp = 'checkbox'
        } else if (elem.name.toLowerCase().search('@slot') > -1) {
            resp = 'slot'
        } else if (elem.name.toLowerCase().search('@list') > -1) {
            resp = 'list'
        } else if (
            elem.name.toLowerCase().search('@radio') > -1 &&
            elem.name.toLowerCase().search('@radiogroup') === -1
        ) {
            resp = 'radio'
        } else if (elem.name.toLowerCase().search('@radiogroup') > -1) {
            resp = 'radiogroup'
        }
        return resp
    },
    isBasicComponentParent(child, dad) {
        // console.log('--------------- parent ---------------', child, dad);
        let resp = false
        if (child.parent && child.parent.guid === dad.guid) {
            resp = true
        } else if (child.parent) {
            resp = this.isBasicComponentParent(child.parent, dad)
        }
        // console.log('--------------- resp ---------------', resp);
        return resp
    },
    // isChild(child, dad) {
    //   let resp = false;
    //   if (dad.children && dad.children.length > 0) {
    //     dad.children.forEach(elem => {
    //       if (!resp) {
    //         if (elem.guid === child.guid) {
    //           resp = true;
    //         } else {
    //           resp = this.isChild(child, elem);
    //         }
    //       }
    //     })
    //   }
    //   return resp;
    // },
    getBasicComponentElementStates(elem) {
        // console.log('--------------- get basic elem ---------------', elem);
        let resp = []
        elem.children.forEach((child) => {
            if (child.name.toLowerCase().search('#default') > -1) {
                resp.push({
                    name: 'Default',
                    elem: child,
                })
            } else if (child.name.toLowerCase().search('#hover') > -1) {
                resp.push({
                    name: 'Hover',
                    elem: child,
                })
            } else if (child.name.toLowerCase().search('#active') > -1) {
                resp.push({
                    name: 'Active',
                    elem: child,
                })
            } else if (child.name.toLowerCase().search('#checked') > -1) {
                resp.push({
                    name: 'Checked',
                    elem: child,
                })
            } else if (child.name.toLowerCase().search('#placeholder') > -1) {
                resp.push({
                    name: 'Placeholder',
                    elem: child,
                })
            } else if (child.name.toLowerCase().search('#value') > -1) {
                resp.push({
                    name: 'Value',
                    elem: child,
                })
            }
        })
        // console.log('--------------- A ---------------', resp);
        return resp
    },
    getBasicComponentElementByTag(elem, state) {
        // console.log('--------------- get basic elem ---------------', elem);
        let resp
        elem.children.forEach((child) => {
            if (
                child.name.toLowerCase().search(`#${state.toLowerCase()}`) > -1
            ) {
                resp = child
            }
        })
        // console.log('--------------- A ---------------', resp);
        return resp
    },
    // getBasicComponentState: async function (selection, elem, type, state) {

    //   let resp = this.getBasicComponentElementByTag(elem, state);
    //   if (resp) {
    //     return resp;
    //   }

    //   if (type.toLowerCase() === 'button') {
    //     if (state.toLowerCase() === 'default') {
    //       // Retorna o próprio elemento porque na busca anterior não encontrou nenhum state com o
    //       // nome passado e não foi encontrado nenhum elemento que corresponda o padrão de states
    //       return elem;
    //     } else {
    //       await this.makeButtonStates(selection, elem);
    //       elem = selection.items[0];
    //       return this.getBasicComponentElementByTag(elem, state);
    //     }
    //   }
    // },
    isEligibleToBasicComponent(elem, type) {
        if (type.toLowerCase() === 'button' || type.toLowerCase() === 'link') {
            return this.isEligibleToButton(elem)
        } else if (type.toLowerCase() === 'checkbox') {
            return this.isEligibleToButton(elem)
        } else if (type.toLowerCase() === 'radio') {
            return this.isEligibleToButton(elem)
        } else if (type.toLowerCase() === 'textinput') {
            return this.isEligibleToTextInput(elem)
        } else {
            return false
        }
    },
    isEligibleToButton(elem) {
        if (
            _utils.getElementType(elem) === 'Group' &&
            elem.children &&
            elem.children.length > 0
        ) {
            return true
        } else {
            return false
        }
    },
    isEligibleToTextInput(elem) {
        if (
            _utils.getElementType(elem) === 'Group' &&
            elem.children &&
            elem.children.length > 0
        ) {
            let recCount = 0
            let textCount = 0
            elem.children.forEach((child) => {
                if (child instanceof Rectangle) {
                    recCount++
                } else if (child instanceof Text) {
                    textCount++
                }
            })
            if (
                elem.children &&
                elem.children.length === 2 &&
                recCount === 1 &&
                textCount === 1
            ) {
                return true
            } else {
                return false
            }
        } else {
            return false
        }
    },
    makeABasicComponent: async function(elem, type) {
        if (type.toLowerCase() === 'button') {
            await this.makeAButton(elem)
        } else if (type.toLowerCase() === 'link') {
            await this.makeALink(elem)
        } else if (type.toLowerCase() === 'checkbox') {
            await this.makeACheckbox(elem)
        } else if (type.toLowerCase() === 'radio') {
            await this.makeARadio(elem)
        } else if (type.toLowerCase() === 'textinput') {
            await this.makeATextInput(elem)
        }
    },
    resetBasicComponent: async function(elem) {
        let name = elem.name
        if (name.search('@') > -1) {
            name = name.split('@')[0]
            if (name.charAt(name.length - 1) === ' ') {
                name = name.substr(0, name.length - 1)
            }
        }
        elem.name = name
    },
    makeAButton: async function(elem) {
        if (!_utils.isBasicComponent(elem)) {
            elem.name = `${elem.name} @Button`
        }
    },
    makeALink: async function(elem) {
        if (!_utils.isBasicComponent(elem)) {
            elem.name = `${elem.name} @Link`
        }
    },
    makeACheckbox: async function(elem) {
        if (!_utils.isBasicComponent(elem)) {
            elem.name = `${elem.name} @Checkbox`
        }
    },
    makeARadio: async function(elem) {
        if (!_utils.isBasicComponent(elem)) {
            elem.name = `${elem.name} @Radio`
        }
    },
    makeATextInput: async function(elem) {
        if (!_utils.isBasicComponent(elem)) {
            elem.name = `${elem.name} @TextInput`
        }
    },
    formatBasicComponent: async function(selection, elem, type) {
        if (
            type.toLowerCase() === 'checkbox' ||
            type.toLowerCase() === 'radio' ||
            type.toLowerCase() === 'button' ||
            type.toLowerCase() === 'link'
        ) {
            let defaultState = this.getBasicComponentElementByTag(
                elem,
                'default'
            )
            if (!defaultState) {
                // let childToSelect;
                // elem.children.forEach(child => {
                //   childToSelect = child;
                // })
                let childrenToSelect = []
                elem.children.forEach((child) => {
                    childrenToSelect.push(child)
                })
                selection.items = childrenToSelect
                _commands.group()
                defaultState = selection.items[0]
                defaultState.name = `Default #default`
                _commands.group()
                let groupedElem = selection.items[0]
                groupedElem.name = elem.name
                groupedElem.pluginData = elem.pluginData
                elem.removeFromParent()
                elem = groupedElem
            }
            if (defaultState) {
                let hoverState = this.getBasicComponentElementByTag(
                    elem,
                    'hover'
                )
                if (!hoverState) {
                    selection.items = [defaultState]
                    _commands.duplicate()
                    hoverState = selection.items[0]
                    hoverState.name = 'Hover #hover'
                    hoverState.visible = false
                }
                if (
                    type.toLowerCase() === 'button' ||
                    type.toLowerCase() === 'link'
                ) {
                    let activeState = this.getBasicComponentElementByTag(
                        elem,
                        'active'
                    )
                    if (!activeState) {
                        selection.items = [defaultState]
                        _commands.duplicate()
                        activeState = selection.items[0]
                        activeState.name = 'Active #active'
                        activeState.visible = false
                    }
                } else if (
                    type.toLowerCase() === 'checkbox' ||
                    type.toLowerCase() === 'radio'
                ) {
                    let checkedState = this.getBasicComponentElementByTag(
                        elem,
                        'checked'
                    )
                    if (!checkedState) {
                        selection.items = [defaultState]
                        _commands.duplicate()
                        checkedState = selection.items[0]
                        checkedState.name = 'Checked #checked'
                        checkedState.visible = false
                    }
                }
            }
        } else if (type.toLowerCase() === 'textinput') {
            let containerElement = this.getBasicComponentElementByTag(
                elem,
                'container'
            )
            if (!containerElement) {
                let containerElement
                elem.children.forEach((child) => {
                    if (child instanceof Rectangle) {
                        containerElement = child
                    }
                })
                containerElement.name = `Container #container`
            }

            let placeholderState = this.getBasicComponentElementByTag(
                elem,
                'placeholder'
            )
            if (!placeholderState) {
                let placeholderState
                elem.children.forEach((child) => {
                    if (child instanceof Text) {
                        placeholderState = child
                    }
                })
                placeholderState.name = `Placeholder #placeholder`

                if (placeholderState) {
                    let valueState = this.getBasicComponentElementByTag(
                        elem,
                        'value'
                    )
                    if (!valueState) {
                        selection.items = [placeholderState]
                        _commands.duplicate()
                        valueState = selection.items[0]
                        valueState.name = 'Value #value'
                        valueState.text = '@value'
                        valueState.visible = false
                    }
                }
            }
        }
        selection.items = [elem]
    },
    showBasicComponentState: async function(selection, elem, type, state) {
        if (
            type.toLowerCase() === 'button' ||
            type.toLowerCase() === 'link' ||
            type.toLowerCase() === 'checkbox' ||
            type.toLowerCase() === 'radio'
        ) {
            let defaultState = this.getBasicComponentElementByTag(
                elem,
                'default'
            )
            if (defaultState) {
                if (state.toLowerCase() === 'default') {
                    defaultState.visible = true
                } else {
                    defaultState.visible = false
                }
            }
            let hoverState = this.getBasicComponentElementByTag(elem, 'hover')
            if (hoverState) {
                if (state.toLowerCase() === 'hover') {
                    hoverState.visible = true
                } else {
                    hoverState.visible = false
                }
            }
            if (
                type.toLowerCase() === 'button' ||
                type.toLowerCase() === 'link'
            ) {
                let activeState = this.getBasicComponentElementByTag(
                    elem,
                    'active'
                )
                if (activeState) {
                    if (state.toLowerCase() === 'active') {
                        activeState.visible = true
                    } else {
                        activeState.visible = false
                    }
                }
            } else if (
                type.toLowerCase() === 'checkbox' ||
                type.toLowerCase() === 'radio'
            ) {
                let checkedState = this.getBasicComponentElementByTag(
                    elem,
                    'checked'
                )
                if (checkedState) {
                    if (state.toLowerCase() === 'checked') {
                        checkedState.visible = true
                    } else {
                        checkedState.visible = false
                    }
                }
            }
        } else if (type.toLowerCase() === 'textinput') {
            let placeholderState = this.getBasicComponentElementByTag(
                elem,
                'placeholder'
            )
            if (placeholderState) {
                if (state.toLowerCase() === 'placeholder') {
                    placeholderState.visible = true
                } else {
                    placeholderState.visible = false
                }
            }
            let valueState = this.getBasicComponentElementByTag(elem, 'value')
            if (valueState) {
                if (state.toLowerCase() === 'value') {
                    valueState.visible = true
                } else {
                    valueState.visible = false
                }
            }
        }
    },
    analyseGroup: async function(node) {
        if (node.name.search('@Button') > -1) {
            await this.formatButton(node)
        } else if (node.name.search('@TextInput') > -1) {
            await this.formatTextinput(node)
        } else if (node.name.search('@Checkbox') > -1) {
            await this.formatCheckbox(node)
        } else if (node.name.search('@Radio') > -1) {
            await this.formatRadio(node)
        }
    },
    formatButton: async function(node) {
        node.children.forEach((child) => {
            if (
                child.name.search('#hover') > -1 ||
                child.name.search('#active') > -1
            ) {
                if (child.visible === true) {
                    child.visible = false
                }
            } else if (
                child.name.search('#default') > -1 &&
                child.visible === false
            ) {
                child.visible = true
            }
        })
    },
    formatTextinput: async function(node) {
        node.children.forEach((child) => {
            if (
                child.name.search('#placeholder') > -1 &&
                child.visible === false
            ) {
                child.visible = true
            } else if (
                child.name.search('#value') > -1 &&
                child.visible === true
            ) {
                child.visible = false
            }
        })
    },
    formatCheckbox: async function(node) {
        node.children.forEach((child) => {
            if (
                child.name.search('#hover') > -1 ||
                child.name.search('#checked') > -1
            ) {
                if (child.visible === true) {
                    child.visible = false
                }
            } else if (
                child.name.search('#default') > -1 &&
                child.visible === false
            ) {
                child.visible = true
            }
        })
    },
    formatRadio: async function(node) {
        node.children.forEach((child) => {
            if (
                child.name.search('#hover') > -1 ||
                child.name.search('#checked') > -1
            ) {
                if (child.visible === true) {
                    child.visible = false
                }
            } else if (
                child.name.search('#default') > -1 &&
                child.visible === false
            ) {
                child.visible = true
            }
        })
    },
    getUsedFontsToImport(usedFonts) {
        let resp = []
        Object.keys(usedFonts).forEach((index) => {
            if (
                !usedFonts[index].ignore ||
                (usedFonts[index].ignore && usedFonts[index].ignore === false)
            ) {
                resp.push({
                    type: 'font',
                    name: usedFonts[index].name,
                    instanceName: usedFonts[index].instanceName,
                    fileName: usedFonts[index].fileName,
                    extension: _utils.getFileExtentionFromString(
                        usedFonts[index].fileName
                    ),
                })
            }
        })
        return resp
    },
    getUsedFontsToExport(usedFonts) {
        let resp = []
        Object.keys(usedFonts).forEach((index) => {
            if (usedFonts[index].file) {
                resp.push(usedFonts[index])
            }
        })
        return resp
    },
    getUsedFonts(elem, commonFonts) {
        let fonts = []

        if (elem instanceof Text) {
            let nova = true
            let instanceName = `${_utils
                .stripChar(elem.fontFamily)
                .toLowerCase()}_${_utils
                .stripChar(elem.fontStyle)
                .toLowerCase()}`

            Object.keys(fonts).forEach((index) => {
                if (fonts[index].instanceName === instanceName) {
                    nova = false
                }
            })

            if (nova) {
                let unusual = true
                Object.keys(commonFonts).forEach((index) => {
                    if (commonFonts[index] === elem.fontFamily) {
                        unusual = false
                    }
                })
                if (unusual) {
                    fonts.push({
                        type: 'font',
                        name: elem.fontFamily,
                        style: elem.fontStyle,
                        instanceName: instanceName,
                        fileName: '',
                        path: '',
                        file: null,
                        extension: '',
                        ignore: false,
                        imported: false,
                    })
                }
            }

            if (elem.styleRanges && elem.styleRanges.length > 0) {
                Object.keys(elem.styleRanges).forEach((index) => {
                    let nova = true
                    let instanceName = `${_utils
                        .stripChar(elem.styleRanges[index].fontFamily)
                        .toLowerCase()}_${_utils
                        .stripChar(elem.styleRanges[index].fontStyle)
                        .toLowerCase()}`

                    Object.keys(fonts).forEach((j) => {
                        if (fonts[j].name === instanceName) {
                            nova = false
                        }
                    })

                    if (nova) {
                        let unusual = true
                        Object.keys(commonFonts).forEach((m) => {
                            if (
                                commonFonts[m] ===
                                elem.styleRanges[index].fontFamily
                            ) {
                                unusual = false
                            }
                        })
                        if (unusual) {
                            fonts.push({
                                type: 'font',
                                name: elem.styleRanges[index].fontFamily,
                                style: elem.styleRanges[index].fontStyle,
                                instanceName: instanceName,
                                fileName: '',
                                path: '',
                                file: null,
                                extension: '',
                                ignore: false,
                                imported: false,
                            })
                        }
                    }
                })
            }
        } else if (elem.children && elem.children.length > 0) {
            elem.children.forEach((child) => {
                let nFonts = this.getUsedFonts(child, commonFonts)
                Object.keys(nFonts).forEach((index) => {
                    let nova = true
                    Object.keys(fonts).forEach((j) => {
                        if (
                            nFonts[index].instanceName === fonts[j].instanceName
                        ) {
                            nova = false
                        }
                    })
                    if (nova) {
                        fonts.push(nFonts[index])
                    }
                })
            })
        }

        return fonts
    },
    preConvertion: async function(selection) {
        // ANCHOR preConvertion
        let node = selection.items[0]

        // TODO gerar e marcar com uuid o node original
        // TODO duplicar e esconder a cópia para manipular
        // TODO marcar a cópia com os mesmos uuids do original se já não vier marcado
        // TODO destravar tudo marcando quais estavam travados
        // TODO retirar rotação de tudo marcando quais estavam rotacionados e quanto
        // TODO retirar sombras de tudo marcando quais estavam com sombra e como
        // TODO transformar não modificáveis em group marcando quais eram seus tipos orinais
        // await this.identify(node)
        //   .then(() => {
        //     console.log('--------------- IDENTIFICATED ---------------');
        //   })
        //   .catch(error => {
        //     console.log(error)
        //     throw new Error(error)
        //   })
        // await this.checkIdentify(node)
        //   .then(() => {
        //     console.log('--------------- CHECKED ---------------');
        //   })
        //   .catch(error => {
        //     console.log(error)
        //     throw new Error(error)
        //   })
        // console.log('--------------- info ---------------', selection, node);
        let selectedNode
        // let lockedList = this.unlock(node);

        if (_utils.getElementType(node) === 'Artboard') {
            let pluginData = {
                type: 'Artboard',
                viewportHeight: node.viewportHeight,
                fillEnabled: node.fillEnabled,
                guid: node.guid,
                boundsInParent: node.boundsInParent,
                localBounds: node.localBounds,
                globalBounds: node.globalBounds,
                globalDrawBounds: node.globalDrawBounds,
                topLeftInParent: node.topLeftInParent,
                translation: node.translation,
                localCenterPoint: node.localCenterPoint,
                // sign: _utils.getElementSign(node),
            }

            // let currentSelecion = selection.items;

            let box = new Rectangle()
            box.pluginData = JSON.stringify(
                this.setPluginData(null, { markedForRemove: true })
            )
            box.visible = true
            box.name = 'Fake Background Artboard'
            box.width = node.globalBounds.width
            box.height = node.globalBounds.height
            box.markedForExport = node.markedForExport
            if (
                node.fill instanceof RadialGradient ||
                node.fill instanceof LinearGradient
            ) {
                pluginData.fillType = 'gradient'
                // box.fill = new Color('cyan')
                pluginData.fill = new Color('white').toRgba(true)
                let children = {}
                node.children.forEach((child) => {
                    children[child.guid] = node.visible
                    child.visible = false
                })
                await _storage
                    .saveTempImage(node, `${node.guid}.png`)
                    .then((base64) => {
                        pluginData.base64 = base64
                        const imageFill = new ImageFill(
                            `data:image/png;base64,${base64}`
                        )
                        box.fill = imageFill

                        node.children.forEach((child) => {
                            child.visible = children[child.guid]
                        })
                    })
                    .catch((error) => {
                        console.log(error)
                    })
            } else {
                pluginData.fillType = 'color'
                box.fill = node.fill
                pluginData.fill = new Color(node.fill).toRgba(true)
            }

            // let self = this;
            // selection.items = [node];

            // editDocument({ editLabel: "Duplicating content do capture specs." }, function () {

            // let nde = selection.items[0];

            node.addChild(box, 0)
            box.moveInParentCoordinates(0, 0)

            let childrenToSelect = []
            let lockedElements = []
            node.children.forEach((child) => {
                if (child.locked && child.locked === true) {
                    child.locked = false
                    lockedElements.push(child.guid)
                }
                childrenToSelect.push(child)
            })
            // eslint-disable-next-line require-atomic-updates
            selection.items = childrenToSelect
            _commands.group()
            let originalsGrouped = selection.items[0]
            // originalsGrouped.visible = false
            _commands.duplicate()
            selectedNode = selection.items[0]
            selectedNode.visible = true
            selectedNode.name = node.name
            selectedNode.pluginData = JSON.stringify(
                this.setPluginData(
                    node.pluginData && node.pluginData !== ''
                        ? JSON.parse(node.pluginData)
                        : null,
                    pluginData
                )
            )

            // this.fillNames(originalsGrouped, selectedNode)

            // eslint-disable-next-line require-atomic-updates
            selection.items = [originalsGrouped]
            originalsGrouped.children.forEach((child) => {
                if (
                    child.pluginData &&
                    child.pluginData !== '' &&
                    JSON.parse(child.pluginData).markedForRemove &&
                    JSON.parse(child.pluginData).markedForRemove === true
                ) {
                    child.removeFromParent()
                }
            })
            _commands.ungroup()
            // eslint-disable-next-line require-atomic-updates
            if (lockedElements.length > 0) {
                node.children.forEach((child) => {
                    Object.keys(lockedElements).forEach((index) => {
                        if (lockedElements[index] === child.guid) {
                            child.locked = true
                        }
                    })
                })
            }
            selection.items = [selectedNode]
            // selectedNode = true;
            // });

            // selection.items = currentSelecion;

            // selectedNode = selectedNode
        } else {
            let currentSelecion = selection.items
            selection.items = [node]
            _commands.duplicate()
            selectedNode = selection.items[0]
            selectedNode.visible = true
            selection.items = currentSelecion
        }

        // this.lock(node, lockedList);

        // const currentSelecion = selection.items
        // this.preventEditContextIssues(selection, selectedNode)
        //     .then(() => {
        //         console.log(
        //             '--------------- RESULT PREVENT ---------------',
        //             selectedNode
        //         )
        //     })
        //     .catch((err) => {
        //         console.log(
        //             '--------------- PREVENT EDIT CONTEXT ISSUE - ERROR ---------------',
        //             err
        //         )
        //     })
        // selection.items = currentSelecion

        if (selectedNode) {
            return selectedNode
        } else {
            throw new Error('Error on pre-convertion.')
        }

        // await this.purify(selection, selectedNode)
        //   .then(() => {
        //     console.log('--------------- PURIFIED ---------------');
        //   })
        //   .catch(error => {
        //     console.log(error)
        //     throw new Error(error)
        //   })

        // await this.checkIdentify(selectedNode)
        //   .then(() => {
        //     console.log('--------------- CHECKED ---------------');
        //   })
        //   .catch(error => {
        //     console.log(error)
        //     throw new Error(error)
        //   })

        // return selectedNode
    },
    // preventEditContextIssues: async function(selection, node) {
    //     // ANCHOR preventEditContextIssues

    //     console.log('--------------- A ---------------', node)

    //     selection.items = [node]
    //     let fakeGroup

    //     if (
    //         node instanceof RepeatGrid ||
    //         node instanceof SymbolInstance ||
    //         node.mask
    //     ) {
    //         console.log(
    //             '--------------- B ---------------'
    //             // node.children.length,
    //             // node.children.at(0)
    //         )
    //         if (
    //             node instanceof SymbolInstance &&
    //             node.children.length === 1 &&
    //             node.children.at(0).children &&
    //             node.children.at(0).children.length > 0
    //         ) {
    //             console.log('--------------- C ---------------', node)
    //             _commands.ungroup()
    //             // console.log(
    //             //     '--------------- AQUI ---------------',
    //             //     node,
    //             //     node.children.length,
    //             //     selection.itemsIncludingLocked[0]
    //             // )
    //             // fakeGroup = selection.items[0]
    //             fakeGroup = selection.itemsIncludingLocked[0]
    //             // } else if (type === 'RepeatGrid' || node.mask) {
    //         } else {
    //             console.log(
    //                 '--------------- ARTBOARD BEFORE GROUP COMMAND ---------------',
    //                 selection.focusedArtboard
    //             )
    //             console.log(
    //                 '--------------- SELECTION BEFORE GROUP COMMAND ---------------',
    //                 selection.items
    //             )
    //             _commands.ungroup()
    //             // _commands.duplicate()
    //             _commands.group()
    //             console.log(
    //                 '--------------- SELECTION AFTER GROUP COMMAND ---------------',
    //                 selection.items
    //             )
    //             console.log(
    //                 '--------------- ARTBOARD AFTER GROUP COMMAND ---------------',
    //                 selection.focusedArtboard
    //             )
    //             // fakeGroup = selection.items[0]
    //             fakeGroup = selection.itemsIncludingLocked[0]
    //             console.log(
    //                 '--------------- D - FAKE GROUP ---------------',
    //                 fakeGroup
    //             )
    //             console.log('--------------- D - NODE ---------------', node)
    //             selection.items = [node]
    //             _commands.ungroup()
    //             console.log(
    //                 '--------------- D - SELECTION ---------------',
    //                 selection.items
    //             )
    //             console.log(
    //                 '--------------- D - FAKE GROUP ---------------',
    //                 fakeGroup
    //             )
    //             // if (node instanceof SymbolInstance) {
    //             //     _commands.ungroup()
    //             // }
    //         }
    //         console.log('--------------- E ---------------')

    //         if (
    //             fakeGroup &&
    //             fakeGroup.children &&
    //             fakeGroup.children.length > 0
    //         ) {
    //             console.log('--------------- F ---------------')
    //             fakeGroup.children.forEach((child) => {
    //                 this.preventEditContextIssues(selection, child)
    //             })
    //         }
    //     } else if (node.children && node.children.length > 0) {
    //         console.log('--------------- G ---------------')
    //         try {
    //             node.children.forEach((child) => {
    //                 this.preventEditContextIssues(selection, child)
    //             })
    //         } catch (err) {
    //             console.log('--------------- ERROR ---------------', err)
    //         }
    //     }
    // },
    // unlock(node, lockedList) {
    //   if (!lockedList) {
    //     lockedList = {};
    //   }
    //   if (node.locked && node.locked === true) {
    //     lockedList[node.guid] = { locked: true, }
    //     node.locked = false;
    //   } else {
    //     lockedList[node.guid] = { locked: false, }
    //   }
    //   node.children.forEach(child => {
    //     lockedList = Object.assign({}, lockedList, this.unlock(child, lockedList));
    //   })
    //   return lockedList;
    // },
    // lock(node, lockedList) {
    //   node.locked = lockedList[node.guid];
    //   node.children.forEach(child => {
    //     this.lock(child, lockedList);
    //   })
    // },
    // fillNames(original, target) {
    //     target.name = original.name;
    //     // console.log('--------------- FILL NAMES ---------------', original.name, target.name);
    //     console.log(
    //         '--------------- FILL NAMES ---------------',
    //         original,
    //         target
    //     )
    //     if (target.children && target.children.length > 0) {
    //         // console.log('--------------- info ---------------', original.children.length, original, target.children.length, target);
    //         for (var i = 0; i < target.children.length; i++) {
    //             // console.log('--------------- info ---------------', original.children.at(i), target.children.at(i));
    //             this.fillNames(original.children.at(i), target.children.at(i))
    //         }
    //     }
    // },
    identify: async function(node) {
        if (node.pluginData) {
            let pluginData = JSON.parse(node.pluginData)
            if (pluginData._id) {
                if (pluginData._id === '') {
                    pluginData._id = `x${this.guidSmall()}`
                }
            } else {
                pluginData._id = `x${this.guidSmall()}`
            }
            pluginData.name = node.name
            node.pluginData = JSON.stringify(pluginData)
        } else {
            node.pluginData = JSON.stringify({
                _id: `x${this.guidSmall()}`,
                name: node.name,
            })
        }
        node.children.forEach((child) => {
            this.identify(child)
        })
    },
    checkIdentify: async function(node) {
        console.log(
            '--------------- CHECK IDENTITY ---------------',
            node.name,
            node.pluginData
        )
        node.children.forEach((child) => {
            this.checkIdentify(child)
        })
    },
    // purify: async function(selection, node) {
    //     console.log('--------------- PURIFY ---------------', node.name)
    //     await this.purifyNode(selection, node, true)
    //         .then(() => {})
    //         .catch((error) => {
    //             console.log(error)
    //             throw new Error(error)
    //         })
    //     let children = []
    //     node.children.forEach((child) => {
    //         children.push(child)
    //     })
    //     await this.doPurify(selection, children)
    //         .then(() => {})
    //         .catch((error) => {
    //             console.log(error)
    //             throw new Error(error)
    //         })
    // },
    // purifyNode: async function(selection, node, ignoreContainer) {
    //     const type = _utils.getElementType(node)
    //     console.log(
    //         '--------------- PURIFY NODE ---------------',
    //         node.name,
    //         type,
    //         node.isContainer,
    //         ignoreContainer,
    //         node.mask
    //     )
    //     if (!ignoreContainer && node.isContainer) {
    //         await this.purify(selection, node)
    //             .then(() => {
    //                 // node = purifiedNode
    //             })
    //             .catch((error) => {
    //                 console.log(error)
    //                 throw new Error(error)
    //             })
    //     } else {
    //         let pluginData =
    //             node.pluginData && node.pluginData !== ''
    //                 ? JSON.parse(node.pluginData)
    //                 : {}
    //         const currentSelecion = selection.items
    //         if (type !== 'Artboard') {
    //             if (
    //                 type === 'RepeatGrid' ||
    //                 type === 'SymbolInstance' ||
    //                 node.mask
    //             ) {
    //                 selection.items = [node]
    //                 _commands.duplicate()
    //                 node.removeFromParent()
    //                 _commands.ungroup()
    //                 _commands.group()
    //                 node = selection.items[0]
    //             }

    //             pluginData.locked = node.locked
    //             node.locked = false

    //             if (!node.isContainer) {
    //                 pluginData.strokeWidth = node.strokeWidth
    //                 node.strokeWidth = 0

    //                 if (node.shadow) {
    //                     pluginData.shadow = { visible: node.shadow.visible }
    //                     let shadow = node.shadow
    //                     shadow.visible = false
    //                     node.shadow = shadow
    //                 }
    //             }

    //             pluginData.rotation = node.rotation
    //             if (parseFloat(node.rotation) !== 0) {
    //                 await node.rotateAround(
    //                     node.rotation * -1,
    //                     node.localCenterPoint
    //                 )
    //             }
    //         }
    //         node.pluginData = JSON.stringify(pluginData)
    //         selection.items = currentSelecion
    //     }
    //     return true
    // },
    // doPurify: async function(selection, children) {
    //     // console.log('--------------- DO PURIFY ---------------', children[0].name);
    //     let purifiedChildren = []
    //     await this.purifyNode(selection, children[0])
    //         .then((purifiedChild) => {
    //             // purifiedChildren.push(purifiedChild)
    //         })
    //         .catch((error) => {
    //             console.log(error)
    //             throw new Error(error)
    //         })
    //     children.splice(0, 1)
    //     if (children.length > 0) {
    //         await this.doPurify(selection, children)
    //             .then((doPurifiedChildren) => {
    //                 // purifiedChildren = purifiedChildren.concat(doPurifiedChildren)
    //             })
    //             .catch((error) => {
    //                 console.log(error)
    //                 throw new Error(error)
    //             })
    //     }
    //     return true
    // },
}
