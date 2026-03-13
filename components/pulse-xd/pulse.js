/* eslint-disable require-atomic-updates */
const _inter = window.require('interactions')
const { Group } = window.require('scenegraph')
const _utils = require('./utils')
// const _conversor = require('./conversor')
module.exports = {
    /**
     * Acrescentar dados ao plugin data de um elemento SceneNode
     * @param {SceneNode} elem
     * @param {Object} data dados para acrescentar no pluginData do elemento
     */
    setPluginData(elem, data) {
        // ANCHOR setPluginData
        if (elem.pluginData && elem.pluginData !== '') {
            let pData = JSON.parse(elem.pluginData)
            pData = Object.assign({}, pData, data)
            elem.pluginData = JSON.stringify(pData)
        } else {
            elem.pluginData = JSON.stringify(data)
        }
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
    // // FIXME projeto abortado temporariamente, pois possui muitas implicações (rotate, etc)
    // resizeElement: async function(elem, width, height) {
    //     let scales = this.getSizeDifferenceScale(
    //         elem.globalBounds.width,
    //         elem.globalBounds.height,
    //         width,
    //         height
    //     )
    //     console.log('--------------- scales ---------------', scales)
    //     await this.resizeElementToScale(
    //         elem,
    //         scales.scaleWidth,
    //         scales.scaleHeight
    //     )
    // },
    // resizeElementToScale: async function(elem, scaleWidth, scaleHeight) {
    //     console.log(
    //         '--------------- resizeElementToScale ---------------',
    //         elem.name,
    //         `${elem.globalBounds.width} * ${scaleWidth}`,
    //         ` ===> ${elem.globalBounds.width * scaleWidth}`
    //     )
    //     if (!(elem instanceof Group)) {
    //         elem.resize(
    //             elem.globalBounds.width * scaleWidth,
    //             elem.globalBounds.height * scaleHeight
    //         )
    //     }
    //     if (elem.children && elem.children.length > 0) {
    //         let children = []
    //         elem.children.forEach((child) => {
    //             children.push(child)
    //         })
    //         await this.executeAsyncWithChildrenAllTask(
    //             children,
    //             async (child) => {
    //                 await this.resizeElementToScale(
    //                     child,
    //                     scaleWidth,
    //                     scaleHeight
    //                 )
    //             }
    //         )
    //     }
    // },
    getSizeDifferenceScale(width, height, newWidth, newHeight) {
        let wp = parseFloat(newWidth / width)
        let hp = parseFloat(newHeight / height)
        return { scaleWidth: wp, scaleHeight: hp }
    },
    getElementAncestorInFocusedArtboard(elem, focusedArtboardGuid) {
        let ancestor
        if (elem.guid === focusedArtboardGuid) {
            return null
        } else if (elem.parent && elem.parent.guid === focusedArtboardGuid) {
            ancestor = elem
        }
        if (ancestor) {
            return ancestor
        } else if (elem.parent) {
            return this.getElementAncestorInFocusedArtboard(
                elem.parent,
                focusedArtboardGuid
            )
        } else {
            return null
        }
    },
    fillElement(selection, elem, notFillParent) {
        // console.log('--------------- info ---------------', selection, elem)
        let type = _utils.getElementType(elem)
        let resp = {
            type: type,
            name: elem.name,
            guid: elem.guid,
            visible: elem.visible,
            locked: elem.locked,
            isInEditContext: selection.isInEditContext(elem),
            markedForExport: elem.markedForExport,
            parent:
                (notFillParent && notFillParent === true) || !elem.parent
                    ? null
                    : this.fillElement(selection, elem.parent, true),
            children: null,
        }
        if (
            type === 'Group' ||
            type === 'SymbolInstance' ||
            type === 'RepeatGrid' ||
            type === 'BooleanGroup'
        ) {
            resp.opened = true
        }
        return resp
    },
    fillElementTree(selection, elem) {
        let tree = this.fillElement(selection, elem)

        if (elem.children && elem.children.length > 0) {
            tree.children = {}
            elem.children.forEach((child) => {
                tree.children[child.guid] = this.fillElementTree(
                    selection,
                    child
                )
            })
        }

        return tree
    },
    // ANCHOR getEditContextWorkTree
    getEditContextWorkTree(selection, elem, focusedArtboard) {
        let ancestor = this.getElementAncestorInFocusedArtboard(
            elem,
            focusedArtboard.guid
        )
        let tree = {}
        tree = this.fillElement(selection, focusedArtboard)

        if (focusedArtboard.children && focusedArtboard.children.length > 0) {
            tree.children = {}
            focusedArtboard.children.forEach((child) => {
                tree.children[child.guid] = this.fillElement(selection, child)
                tree.children[child.guid].opened = false
            })
            if (ancestor) {
                tree.children[ancestor.guid] = this.fillElementTree(
                    selection,
                    ancestor
                )
            }
        }

        return { ancestor: ancestor, tree: tree }
    },
    getAllInteractions() {
        // console.log(
        //     '--------------- _inter ---------------',
        //     _inter.allInteractions
        // )
        let resp =
            _inter.allInteractions && _inter.allInteractions.length > 0
                ? {}
                : null
        Object.keys(_inter.allInteractions).forEach((index) => {
            // console.log(
            //     '--------------- _inter.allInteractions ---------------',
            //     _inter.allInteractions[index].triggerNode,
            //     _inter.allInteractions[index].interactions
            // )
            let interactions = this.getInteractions(
                _inter.allInteractions[index].interactions
            )
            resp[_inter.allInteractions[index].triggerNode.guid] = {
                interactions: interactions,
            }
        })
        return resp
    },
    getInteractions(interactions) {
        // console.log(
        //     '--------------- getInteractions ---------------',
        //     interactions
        // )
        let resp = {
            click: null,
        }
        Object.keys(interactions).forEach((index) => {
            // para cada tipo de trigger mapear a qual event corresponde em
            // https://developer.mozilla.org/pt-BR/docs/Web/Events
            if (interactions[index].trigger.type === 'tap') {
                resp.click = {
                    type:
                        interactions[index].action.type === 'goToArtboard'
                            ? 'go'
                            : null,
                    destination: {
                        guid: interactions[index].action.destination.guid,
                        name: interactions[index].action.destination.name,
                        instanceName: _utils.getInstanceName(
                            interactions[index].action.destination
                        ),
                    },
                    preserveScrollPosition:
                        interactions[index].action.preserveScrollPosition,
                    transition: interactions[index].action.transition,
                }
            }
        })
        // console.log('--------------- resp ---------------', resp)
        return resp
    },
    getRouter(rootNode) {
        let router = {}

        if (_inter.homeArtboard) {
            router.home = _inter.homeArtboard.guid
        } else {
            router.home = null
        }

        let artboards
        rootNode.children.forEach((child) => {
            if (child.pluginData && child.pluginData !== '') {
                if (!artboards) {
                    artboards = {}
                }
                let pData = JSON.parse(child.pluginData)
                if (pData.fileName) {
                    if (!artboards[child.guid]) {
                        artboards[child.guid] = {}
                    }
                    artboards[child.guid].fileName = pData.fileName
                }
                if (pData.index) {
                    artboards[child.guid].index = pData.index
                }
                if (pData.fullPath) {
                    artboards[child.guid].fullPath = pData.fullPath
                }
                if (pData.relativePath) {
                    artboards[child.guid].relativePath = pData.relativePath
                }
                if (router.home && router.home === child.guid) {
                    artboards[child.guid].home = true
                } else {
                    artboards[child.guid].home = false
                }
            }
        })

        router.pages = artboards

        var interactions = this.getAllInteractions()
        // console.log(
        //     '--------------- interrrrrr ---------------',
        //     rootNode,
        //     JSON.stringify(interactions, null, 4)
        // )

        router.interactions = interactions
        // console.log(
        //     '--------------- router ---------------',
        //     JSON.stringify(router, null, 4)
        // )

        return router
    },
    makeButtonOnInteractions(specs, elem, interactions) {
        // console.log('--------------- ELEM ---------------', elem.name)
        // console.log('--------------- ELEM ---------------', elem.guid)
        // console.log(
        //     '--------------- ELEM INTER A ---------------',
        //     interactions[elem.guid]
        // )
        // console.log(
        //     '--------------- ELEM INTER B ---------------',
        //     elem.triggeredInteractions
        // )
        // console.log('--------------- SPECS ---------------', specs.name)

        if (
            interactions[elem.guid] &&
            interactions[elem.guid].interactions &&
            interactions[elem.guid].interactions.click &&
            specs.type === 'Group'
        ) {
            // TODO veriricar se não é algum basic component @Button, @Radio, etc.
            // Task: https://pulse-team.atlassian.net/browse/PP-5?atlOrigin=eyJpIjoiMzdiMDcwN2YyMmI4NDQxNTliYjRiZGI5OWYzNmNmY2UiLCJwIjoiaiJ9
            if (specs.name.search('@Link') === -1) {
                // console.log(
                //     '--------------- LINK ---------------',
                //     specs.name,
                //     interactions.click
                // )
                specs.name = `${specs.name} @Link $href='${
                    interactions[elem.guid].interactions.click.destination.name
                }.html'`
            }
        }

        if (elem.children && elem.children.length > 0) {
            let index = 0
            elem.children.forEach((child) => {
                // console.log(
                //     '--------------- child ---------------',
                //     child.name,
                //     index
                // )
                if (child.name !== 'Fake Background Artboard') {
                    specs.children[index] = this.makeButtonOnInteractions(
                        specs.children[index],
                        child,
                        interactions
                    )
                    index++
                }
            })
        }

        return specs
    },
    resolveInstanceNames(component, instanceNames) {
        if (!instanceNames) {
            instanceNames = []
        }

        if (instanceNames.length > 0) {
            let match = false
            Object.keys(instanceNames).forEach((index) => {
                if (component.instanceName === instanceNames[index]) {
                    match = true
                }
            })
            if (match === true) {
                component.instanceName = `${component.instanceName}-${component.layerOrderPath}`
            }
        }

        instanceNames.push(component.instanceName)

        if (component.children && component.children.length > 0) {
            Object.keys(component.children).forEach((index) => {
                component.children[index] = this.resolveInstanceNames(
                    component.children[index],
                    instanceNames
                )
            })
        }

        return component
    },
    fillElemPaths(component, elemPath) {
        if (elemPath && elemPath !== '') {
            elemPath = `${elemPath}::${component.instanceName}`
        } else {
            elemPath = `${component.instanceName}`
        }

        component.elemPath = elemPath

        if (component.children && component.children.length > 0) {
            Object.keys(component.children).forEach((index) => {
                component.children[index] = this.fillElemPaths(
                    component.children[index],
                    elemPath
                )
            })
        }

        return component
    },
    getAlignEdits(component, edits) {
        if (!edits) {
            edits = {}
        }

        Object.keys(component.props.xd.aligns).forEach((index) => {
            edits[`${component.elemPath}::props::${index}`] =
                component.props.xd.aligns[index]
        })

        if (component.children && component.children.length > 0) {
            Object.keys(component.children).forEach((index) => {
                edits = this.getAlignEdits(component.children[index], edits)
            })
        }

        return edits
    },
    executeAsyncWithChildren: async function(children, task) {
        await _utils.executeAsyncWithChildren(children, task)
    },
    executeAsyncWithChildrenAllTask: async function(children, task) {
        await _utils.executeAsyncWithChildrenAllTask(children, task)
    },
    getApiDataFromComponent(component, data, scope) {
        if (component.props.xd.name.search('@Api') > -1) {
            console.log(
                '--------------- ENCONTROU API ---------------',
                component.props.xd.name
            )
            let apiData = {}
            let sentence = `@Api ${component.props.xd.name.split('@Api')[1]}`
            let sentences = sentence.split(' ')
            Object.keys(sentences).forEach((index) => {
                apiData = Object.assign(
                    {},
                    apiData,
                    this.getApiDataFromText(sentences[index])
                )
            })
            if (apiData.path && scope) {
                apiData.path = `${scope}.${apiData.path}`
            }
            if (apiData.api) {
                apiData.path = `${apiData.api}.${apiData.path}`
            } else if (apiData.path) {
                apiData.api = apiData.path.split('.')[0]
            }
            data[component._id] = apiData
            if (apiData.scoped) {
                scope = apiData.scoped
            }
        }
        if (component.children && component.children.length > 0) {
            component.children.forEach((child) => {
                data = Object.assign(
                    {},
                    data,
                    this.getApiDataFromComponent(child, data, scope)
                )
            })
        }
        return data
    },
    getApiDataFromText(text) {
        let resp = {}
        if (text.indexOf('$') === 0 && text.search('href=') > -1) {
            let href = text.split('$href="')[1]
            resp.href = href.split('"')[0]
        } else if (text.indexOf('$') === 0 && text.search('path=') > -1) {
            let path = text.split('$path="')[1]
            resp.path = path.split('"')[0]
        } else if (text.indexOf('$') === 0 && text.search('scoped=') > -1) {
            let scoped = text.split('$scoped="')[1]
            resp.scoped = scoped.split('"')[0]
        } else if (text.indexOf('$') === 0 && text.search('name=') > -1) {
            let name = text.split('$name="')[1]
            resp.name = name.split('"')[0]
        } else if (text.indexOf('$') === 0 && text.search('src=') > -1) {
            let src = text.split('$src="')[1]
            resp.src = src.split('"')[0]
        } else if (text.indexOf('$') === 0 && text.search('api=') > -1) {
            let api = text.split('$api="')[1]
            resp.api = api.split('"')[0]
        }

        return resp
    },
    getApiEndpoints(apiData) {
        let endpoins = []

        Object.keys(apiData).forEach((index) => {
            if (apiData[index].name && apiData[index].src) {
                endpoins.push(apiData[index])
            }
        })

        return endpoins
    },
    fillInstanceNamesOnApiData(apiData, component) {
        Object.keys(apiData).forEach((index) => {
            let elem = _utils.findComponentByGuid(component, index)
            apiData.instanceName = elem.instanceName
        })
        return apiData
    },
    cleanTextFromApiComponents(component, apiData) {
        Object.keys(apiData).forEach((index) => {
            // console.log(
            //     '--------------- info ---------------',
            //     apiData[index].path,
            //     component.name,
            //     component.type,
            //     component._id,
            //     index
            // )
            if (
                apiData[index].path &&
                index === component._id &&
                (component.type.toLowerCase() === 'text' ||
                    component.type.toLowerCase() === 'textarea')
            ) {
                console.log(
                    '--------------- aqui ---------------',
                    component.name,
                    apiData[index].path,
                    component.props.text
                )
                component.props.text = ''
                console.log(
                    '--------------- depois ---------------',
                    component.props.text
                )
            }
        })
        if (component.children && component.children.length > 0) {
            Object.keys(component.children).forEach((index) => {
                component.children[index] = this.cleanTextFromApiComponents(
                    component.children[index],
                    apiData
                )
            })
        }
        return component
    },
    getPublishedFonts(fonts, focusedArtboardFonts, published) {
        let publishedFonts = []

        Object.keys(focusedArtboardFonts).forEach((i) => {
            let publishedFont = false
            Object.keys(published.publishedFiles).forEach((index) => {
                if (
                    published.publishedFiles[index].instanceName ===
                    focusedArtboardFonts[i].instanceName
                ) {
                    publishedFont = true
                    publishedFonts.push(focusedArtboardFonts[i])
                }
            })
            if (!publishedFont && fonts && fonts.length > 0) {
                Object.keys(fonts).forEach((index) => {
                    if (
                        fonts[index].instanceName ===
                        focusedArtboardFonts[i].instanceName
                    ) {
                        publishedFonts.push(fonts[index])
                    }
                })
            }
        })

        return publishedFonts
    },
    componentNameToPageName(name) {
        name = name.trim()
        name = name.replace(/ /g, '-')
        return name
    },
    setupCodedToPublish(
        component,
        coded,
        apiScripts,
        overwriteClasses,
        meta,
        googleUA
    ) {
        coded.pageName = this.componentNameToPageName(component.props.xd.name)
        coded.html = coded.html.replace(
            '<head>',
            `<head>
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${googleUA}"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());

    gtag('config', '${googleUA}');
</script>
<link rel="icon" type="image/png" href="/favicon.ico?v=1.0">
<meta name="description" content="${meta.description}">
<meta name="keywords" content="${meta.keywords}">
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<meta property="og:title" content="${meta.title}">
<meta property="og:description" content="${meta.description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${meta.url}">
<meta property="og:image" content="${meta.url}/seo.png">
<meta name="author" content="${meta.title}">
<meta http-equiv="Pragma" content="no-cache">
<meta http-equiv="Expires" content="0">
`
        )
        if (coded.pageName.search('-mobile') > -1) {
            coded.mobile = true
            coded.html = coded.html.replace(
                '<meta charset="utf-8">',
                `<meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">`
            )
            coded.html = coded.html.replace(
                '</head>',
                `</head>
<script type="text/javascript">
    <!--
    if (screen.width >= 699) {
    document.location = "${coded.pageName.replace('-mobile', '')}.html";
    }
    //-->
    ${apiScripts}
</script>
`
            )
        } else {
            coded.mobile = false
            coded.html = coded.html.replace(
                '</head>',
                `</head>
<script type="text/javascript">
    <!--
    if (screen.width <= 699) {
    document.location = "${coded.pageName}-mobile.html";
    }
    //-->
    ${apiScripts}
</script>
`
            )
        }
        // coded.css = coded.css.replace(
        //     /src: url\(assets/gi,
        //     `src: url(${coded.instanceName}/assets`
        // )
        coded.html = coded.html.replace(
            '<link rel="stylesheet" href="',
            `<link rel="stylesheet" href="${coded.instanceName}/`
        )
        coded.html = coded.html.replace(
            '</head>',
            `
    <style>
    ${overwriteClasses}
    </style>
</head>
`
        )
        coded.webComponent = coded.webComponent.replace(
            'href="components/',
            'href="page/'
        )
        coded.webComponent = coded.webComponent.replace(
            '.css">',
            `.css">
<style>
${overwriteClasses}
</style>
`
        )
        coded.assets = []
        coded.viewPort = {
            width: component.props.width,
            height: component.props.height,
        }
        coded.index = `<html>
	<head></head>
	<body>
		<home-element id="home"></home-element>
		<script>
			var xmlhttp = new XMLHttpRequest();
			var url = "router.json";
			xmlhttp.onreadystatechange = function() {
				if (this.readyState == 4 && this.status == 200) {
					var resp = JSON.parse(this.responseText);
					window.location = resp.pages[resp.home].relativePath;
				}
			};
			xmlhttp.open("GET", url, true);
			xmlhttp.send();
		</script>
	</body>
</html>
`

        return coded
    },
}
