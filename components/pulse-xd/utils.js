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
    getNodeByGUID,
} = window.require('scenegraph')
module.exports = {
    _DEFAULT_ALIGN: {
        fixedWidth: true,
        fixedHeight: true,
        fixedTop: true,
        fixedRight: false,
        fixedBottom: false,
        fixedLeft: true,
    },
    getInstanceName(elem) {
        let instanceName
        let elementName = this.getElementName(elem)
        instanceName = this.stripChar(elementName)
        return instanceName
    },
    /**
     * ANCHOR getElementByGuid
     * @param {string} guid SceneNode element guid
     */
    getElementByGuid: async function (guid) {
        return await getNodeByGUID(guid)
    },
    /**
     * Retorna um nome válido para um elemento SceneNode
     * @param {SceneNode} elem
     */
    getElementName(elem) {
        let elementName
        let guidName = this.guid()
        if (!elem.name || (elem.name && elem.name === '')) {
            elementName = `No named element ${guidName}`
            if (elem.parent && elem.parent.name && elem.parent.name !== '') {
                elementName = `${elem.parent.name}-${guidName}`
            }
        } else {
            elementName = elem.name
        }
        return elementName
    },
    guid() {
        function s4() {
            return Math.floor((1 + Math.random()) * 0x10000)
                .toString(16)
                .substring(1)
        }
        return s4() + s4() + s4()
    },
    guidBig() {
        function s4() {
            return Math.floor((1 + Math.random()) * 0x10000)
                .toString(16)
                .substring(1)
        }
        return s4() + s4() + s4() + s4() + s4()
    },
    guidSmall() {
        function s4() {
            return Math.floor((1 + Math.random()) * 0x10000)
                .toString(16)
                .substring(1)
        }
        return s4() + s4()
    },
    getFileExtentionFromString(filePath) {
        var re = /(?:\.([^.]+))?$/
        var ext = re.exec(filePath)[1]
        return ext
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

        if (resp.search('-') > -1) {
            let respArray = resp.split('-')
            let firstItem = true
            Object.keys(respArray).forEach((index) => {
                if (firstItem === true) {
                    firstItem = false
                } else {
                    respArray[index] = `${respArray[index]
                        .charAt(0)
                        .toUpperCase()}${respArray[index].substr(
                            1,
                            respArray[index].length
                        )}`
                }
            })
            resp = respArray.join('')
        }

        return resp
    },
    /**
     * Selects the focused artboard, directly or through of an artboard element.
     * @param {Selection} selection scenegraph propertie
     */
    getFocusedArtboard(selection) {
        let resp
        if (selection.items.length > 0) {
            if (selection.items[0] instanceof Artboard) {
                resp = selection.items[0]
            } else if (selection.focusedArtboard && selection.focusedArtboard) {
                resp = selection.focusedArtboard
            }
        }
        return resp
    },
    getPluginData(elem) {
        let pData
        if (elem.pluginData && elem.pluginData !== '') {
            pData = JSON.parse(elem.pluginData)
        }
        return pData
    },
    updatePluginData: async function (elem, data) {
        let pData
        if (elem.pluginData && elem.pluginData !== '') {
            pData = JSON.parse(elem.pluginData)
        } else {
            pData = {}
        }
        pData = Object.assign({}, pData, data)
        elem.pluginData = JSON.stringify(pData)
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
    /**
     * Retorna em texto o tipo do elemento SceneNode
     * @param {SceneNode} node
     * @param {Boolean} checkPluginData verifica se é para chegar o tipo no pluginData do elemento
     */
    getElementType(elem, checkPluginData) {
        let resp
        if (elem instanceof Rectangle) {
            resp = 'Rectangle'
        } else if (elem instanceof Group) {
            if (
                checkPluginData &&
                elem.pluginData &&
                elem.pluginData !== '' &&
                JSON.parse(elem.pluginData).type &&
                JSON.parse(elem.pluginData).type === 'Artboard'
            ) {
                resp = 'Artboard'
            } else {
                resp = 'Group'
            }
        } else if (elem instanceof RepeatGrid) {
            resp = 'RepeatGrid'
        } else if (elem instanceof SymbolInstance) {
            resp = 'SymbolInstance'
        } else if (elem instanceof Text) {
            resp = 'Text'
        } else if (elem instanceof Artboard) {
            resp = 'Artboard'
        } else if (elem instanceof Ellipse) {
            resp = 'Ellipse'
        } else if (elem instanceof Path) {
            resp = 'Path'
        } else if (elem instanceof BooleanGroup) {
            resp = 'BooleanGroup'
        } else if (elem instanceof Polygon) {
            resp = 'Polygon'
        } else if (elem instanceof Line) {
            resp = 'Line'
        }
        // console.log('+++++++++++ RETURNED ELEMENT TYPE - ELEM +++++++++++', elem);
        // console.log('+++++++++++ RETURNED ELEMENT TYPE - ELLIPSE +++++++++++', elem instanceof Ellipse);
        // console.log('+++++++++++ RETURNED ELEMENT TYPE - RESP +++++++++++', resp);
        return resp
    },
    executeAsyncWithChildren: async function (children, task) {
        // let resp
        let items = []
        children.forEach((child) => {
            items.push(child)
        })
        await this.executeAsyncWithChildrenAllTask(items, task)
        // resp = await this.executeAsyncWithChildrenAllTask(items, task)
        // if (resp) {
        //     return resp
        // } else {
        //     throw new Error('Error on execute tasks.')
        // }
    },
    executeAsyncWithChildrenAllTask: async function (items, task) {
        await this.executeAsyncWithChildrenExecuteTask(items[0], task)
        items.splice(0, 1)
        if (items.length > 0) {
            await this.executeAsyncWithChildrenAllTask(items, task)
        }
    },
    executeAsyncWithChildrenExecuteTask: async function (item, task) {
        await task(item)
    },
    findComponentByGuid(component, guid) {
        console.log(
            '--------------- findComponentByGuid ---------------',
            component.name,
            component._id,
            guid
        )
        let comp
        if (component._id === guid) {
            comp = component
        }
        if (!comp && component.children && component.children.length > 0) {
            Object.keys(component.children).forEach((index) => {
                let nComp = this.findComponentByGuid(
                    component.children[index],
                    guid
                )
                if (nComp) {
                    comp = nComp
                }
            })
        }
        console.log(
            '--------------- findComponentByGuid return ---------------',
            comp
        )
        return comp
    },
}
