/* eslint-disable require-atomic-updates */
const PropTypes = require('prop-types')
const React = require('react')
require('./App.css')
// require('@bit/paitoweb.uibox.uibox-xd/dist/uibox.css')

const btoa = require('btoa');
window.btoa = btoa

const { Color, Path } = window.require("scenegraph");
const application = window.require('application')
const { editDocument } = window.require('application')
const fs = window.require('uxp').storage.localFileSystem
const clipboard = window.require("clipboard");

// const { pathThatSvg } = window.require('path-that-svg')
// const svgToPath = require('path-that-svg')
const svgToPath = require('./util/svgToPath')

const { Utils, Pulse, Draw, Storage } = require('../components/pulse-xd')
const { Alert, Button, Spacer } = require('@fabricio.farias/uibox-xd')

// require('highlight.js/styles/github.css');
require('highlight.js/styles/github-gist.css');

const _utils = require('./util/utils')

const Home = require('./containers/home')
const Loader = require('./containers/loader')
const Info = require('./components/Info')


// var bin = "Hello, 世界";
// var b64 = btoa(bin);

// console.log(b64); // "SGVsbG8sIBZM"

// console.log('+++++++++++ XMLSerializer +++++++++++', window.XMLSerializer);

var packageFolder

class App extends React.Component {
    constructor(props) { //@note ––––– constructor
        super(props)

        this.state = {
            initialized: false,
            compWidth: document.documentElement.clientWidth,
            activeView: 'loader',
            loading: 'initializing',
            dspPath: '',
            selectedElementsTypes: null,
            dsp: null,
            dspSettingsName: null,
            dspSettingsPackageVersion: null,
            dspSettingsBuildStatusLabel: null,
            dspLastUpdatedBy: null,
            dspLastUpdated: null,
            components: null,
            filteredComponents: null,
            docs: null,
            filteredDocs: null,
            fonts: null,
            filteredFonts: null,
            colors: null,
            filteredColors: null,
            sizes: null,
            filteredSizes: null,
            custom: null,
            filteredCustom: null,
            focusedArtboardGuid: null,
            notifications: null,
            injectedContent: null,
        }

        this.panel = React.createRef()
        this.documentStateChanged = this.documentStateChanged.bind(this)
    }

    async componentDidMount() {
        window.addEventListener('resize', (e) => {
            if (this.state.compWidth != document.documentElement.clientWidth) {
                this.setState({
                    compWidth: document.documentElement.clientWidth
                });
            }
        });
        let settings = await _utils.initSettings()
        // console.log(
        //     '--------------- initialized: settings ---------------',
        //     settings
        // )

        if (settings) {
            if (!settings.user) {
                settings.user = {
                    id: Utils.guid(),
                    email: null,
                    version: application.version,
                    appLanguage: application.appLanguage,
                    systemLocale: application.systemLocale,
                }
                await _utils.saveSettings(settings)
            }
            let user
            user = settings.user

            // console.log(
            //     '--------------- initialized: user ---------------',
            //     user
            // )

            this.setState({
                initialized: true,
                loading: null,
                user,
            }, () => {
                this.segmentPage('Loader')
            })
        }
    }

    async documentStateChanged(selection, root) { //@note ––––– documentStateChanged
        let focusedArtboard = Utils.getFocusedArtboard(selection)
        let focusedArtboardGuid = focusedArtboard ? focusedArtboard.guid : null
        let selectedElementsTypes = null

        if (selection.items.length >= 1) {
            if (!selectedElementsTypes) {
                selectedElementsTypes = []
            }
            selection.items.forEach(element => {
                selectedElementsTypes.push(Utils.getElementType(element))
            });
        }

        this.setState({
            selectedElementsTypes,
            focusedArtboardGuid,
        })
    }

    segmentTrack(action) {//@note ––––– segmentTrack
        return action
    }

    segmentPage(page) {//@note ––––– segmentPage
        return page
    }

    async onLoadPackage() {//@note ––––– onLoadPackage
        // console.log('+++++++++++ onLoadPackage +++++++++++');
        // await Storage.getProjectFolder()
        //     .then((folder) => {
        //         console.log('+++++++++++ GET PACKAGE FOLDER +++++++++++', folder);
        //         folder.getEntry('dsp.json')
        //     })
        //     .then((entry) => {
        //         console.log('+++++++++++ GET PACKAGE FOLDER - ENTRY +++++++++++', entry);
        //         return entry.read()
        //     })
        //     .then((file) => {
        //         console.log('+++++++++++ GET PACKAGE FOLDER - DSP +++++++++++', file);

        //     })
        //     .catch((error) => {
        //         console.log('+++++++++++ GET PACKAGE FOLDER - ERROR +++++++++++', error);
        //     })
        let _this = this
        let error
        let dsp
        let assets
        let components
        let filteredComponents
        let docs
        let filteredDocs
        let fonts
        let filteredFonts
        let colors = []
        let filteredColors = []
        let sizes = []
        let filteredSizes = []
        let custom = []
        let filteredCustom = []
        let aliases = []
        try {

            if (!packageFolder) {
                await fs
                    .getFolder()
                    .then(function (fd) {
                        if (!fd) {
                            return
                        }
                        packageFolder = fd
                        _this.setState({
                            loading: 'loading-dsp',
                            dspPath: fd.nativePath
                        });
                        return fd.getEntry('dsp.json')
                    })
            }


            await packageFolder.getEntry('dsp.json')
                .then(function (entry) {
                    if (!entry) {
                        return
                    }
                    return entry.read()
                })
                .then(function (entry) {
                    if (!entry) {
                        return
                    }
                    dsp = JSON.parse(entry)
                    // console.log('--------------- READ COMPLETE: dsp.json ---------------');
                    return packageFolder.getEntry('data/components.json')
                })
                .then(function (entry) {
                    if (!entry) {
                        return
                    }
                    return entry.read()
                })
                .then(function (entry) {
                    if (!entry) {
                        return
                    }
                    components = JSON.parse(entry)
                    if (components.entities) {
                        filteredComponents = components.entities
                    }
                    // console.log('--------------- READ COMPLETE: data/components.json ---------------');
                    return packageFolder.getEntry('data/docs.json')
                })
                .then(function (entry) {
                    if (!entry) {
                        return
                    }
                    return entry.read()
                })
                .then(function (entry) {
                    if (!entry) {
                        return
                    }
                    docs = JSON.parse(entry)
                    if (docs.entities) {
                        filteredDocs = docs.entities
                    }
                    // console.log('--------------- READ COMPLETE: data/docs.json ---------------');
                    return packageFolder.getEntry('data/fonts.json')
                })
                .then(function (entry) {
                    if (!entry) {
                        return
                    }
                    return entry.read()
                })
                .then(function (entry) {
                    if (!entry) {
                        return
                    }
                    fonts = JSON.parse(entry)
                    if (fonts.entities) {
                        filteredFonts = fonts.entities
                    }
                    // console.log('--------------- READ COMPLETE: data/fonts.json ---------------');
                    return packageFolder.getEntry('data/tokens.json')
                })
                .then(function (entry) {
                    if (!entry) {
                        return
                    }
                    return entry.read()
                })
                .then(function (entry) {
                    if (!entry) {
                        return
                    }
                    let tokens = JSON.parse(entry)
                    if (tokens.entities) {
                        Object.keys(tokens.entities).forEach((index) => {
                            if (tokens.entities[index].type.toLowerCase() === 'color') {
                                colors.push(tokens.entities[index])
                                // filteredColors.push(tokens.entities[index])
                            }
                            if (tokens.entities[index].type.toLowerCase() === 'size') {
                                sizes.push(tokens.entities[index])
                                // filteredSizes.push(tokens.entities[index])
                            }
                            if (tokens.entities[index].type.toLowerCase() === 'custom') {
                                custom.push(tokens.entities[index])
                                // filteredCustom.push(tokens.entities[index])
                            }
                            if (tokens.entities[index].type.toLowerCase() === 'alias') {
                                aliases.push(tokens.entities[index])
                                // filteredCustom.push(tokens.entities[index])
                            }
                        })
                        // console.log('--------------- READ COMPLETE: data/tokens.json ---------------');
                    }
                })
            // .catch(function (error) {
            //     console.log('+++++++++++ aqui A +++++++++++');
            //     console.log(
            //         '--------------- ERROR GET BASICS CATCH ---------------',
            //         error
            //     )
            //     console.log('+++++++++++ aqui B +++++++++++');
            //     this.setState({
            //         loading: 'initializing'
            //     }, () => {
            //         this.setState({
            //             activeView: 'loader',
            //             dspPath: '',
            //             loading: null,
            //             dsp: null,
            //             components: null,
            //             docs: null,
            //             fonts: null,
            //             tokens: null,
            //         });
            //         console.log('+++++++++++ aqui +++++++++++');
            //     });
            //     throw new Error(error)
            // })


            const assetsFolder = await packageFolder.getEntry('assets')
            const assetsEntries = await assetsFolder.getEntries()
            const allFiles = assetsEntries.filter(entry => entry.isFile);
            Object.keys(allFiles).forEach((index) => {
                if (allFiles[index].name.search('.svg') > -1) {
                    if (!assets) {
                        assets = []
                    }
                    assets.push({
                        name: allFiles[index].name,
                        nativePath: allFiles[index].nativePath,
                    })
                }
            })
            // console.log('--------------- READ COMPLETE: assets ---------------');

            // console.log('+++++++++++ ASSETS +++++++++++', assets);


        } catch (err) {
            // console.log('+++++++++++ ERRORRRRR +++++++++++', err);
            error = err
        }
        // console.log('+++++++++++ dsp +++++++++++', dsp);
        // console.log('+++++++++++ components +++++++++++', components);
        // console.log('+++++++++++ docs +++++++++++', docs);
        // console.log('+++++++++++ fonts +++++++++++', fonts);
        // console.log('+++++++++++ tokens +++++++++++', tokens);

        if (dsp) {

            let replaced = _utils.aliasReplace(colors, sizes, custom, fonts, aliases)
            // console.log('+++++++++++ REPLACED +++++++++++', JSON.stringify(replaced, null, 4));
            // console.log('--------------- COMPLETE: _utils.aliasReplace ---------------');

            if (assets) {
                filteredComponents = _utils.checkAssets(filteredComponents, assets)
                // console.log('+++++++++++ ASSETS +++++++++++', filteredComponents);
            }
            // console.log('--------------- COMPLETE: _utils.checkAssets ---------------');

            colors = replaced.colors
            filteredColors = colors

            sizes = replaced.sizes
            filteredSizes = sizes

            custom = replaced.custom
            filteredCustom = custom

            let fontsWithPacks = _utils.mountFontPacks(replaced.fonts)

            fonts = fontsWithPacks
            filteredFonts = fonts.entities

            this.segmentTrack('load-package')
            this.segmentPage('Home')

            this.setState({
                activeView: 'home',
                loading: null,
                dsp,
                dspSettingsName: dsp.settings.name,
                dspSettingsPackageVersion: dsp.settings.package_version,
                dspSettingsBuildStatusLabel: dsp.settings.build_status_label,
                dspLastUpdatedBy: dsp.last_updated_by,
                dspLastUpdated: dsp.last_updated,
                components,
                filteredComponents,
                docs,
                filteredDocs,
                fonts,
                filteredFonts,
                colors,
                filteredColors,
                sizes,
                filteredSizes,
                custom,
                filteredCustom,
                packageFolder,
            }, () => {
                // console.log('+++++++++++ LOAD PACKAGE OK +++++++++++');
            });
        } else {
            packageFolder = null
            this.setState({
                loading: null,
                dspPath: '',
                loading: null,
                dsp: null,
                dspSettingsName: null,
                dspSettingsPackageVersion: null,
                dspSettingsBuildStatusLabel: null,
                dspLastUpdatedBy: null,
                dspLastUpdated: null,
                components: null,
                filteredComponents: null,
                docs: null,
                filteredDocs: null,
                fonts: null,
                filteredFonts: null,
                colors: null,
                filteredColors: null,
                sizes: null,
                filteredSizes: null,
                custom: null,
                filteredCustom: null,
                notifications: [{ id: Utils.guidSmall, severity: 'error', text: error.message }]
            });
            // throw new Error('No Design System Package found')
            throw new Error(error)
        }

    }

    async onLoadAsset(id, name) {//@note ––––– onLoadAsset

        // console.log('+++++++++++ onLoadAsset +++++++++++', id);
        let _this = this
        this.setState({
            loading: 'loading-asset',
        }, async () => {
            editDocument(async (selection) => {

                let svg

                await this.state.packageFolder.getEntry(`assets/${id}.svg`)
                    .then(function (entry) {
                        if (!entry) {
                            return
                        }
                        return entry.read()
                    })
                    .then(function (entry) {
                        if (!entry) {
                            return
                        }
                        svg = entry.toString()
                    })
                    .catch((error) => {
                        console.log('+++++++++++ ERROR ON INSERT SVG +++++++++++', error);
                    })

                _this.setState({
                    loading: null,
                    // injectedContent: toInject
                }, () => {
                    clipboard.copyText(svg);
                    this.onNotify('info', `The "${name}" value has been copied to clipboard`, 3000)
                })
            })



            // return svg

        });

    }

    onApplyTextFilter(value) {//@note ––––– onApplyTextFilter
        // console.log('+++++++++++ onApplyTextFilter +++++++++++', value);

        /** colors */

        let filteredColors = []
        if (this.state.colors) {
            Object.keys(this.state.colors).forEach((index) => {
                if (
                    this.state.colors[index].name &&
                    this.state.colors[index].name !== "" &&
                    this.state.colors[index].name.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredColors.push(this.state.colors[index])
                } else if (
                    this.state.colors[index].id &&
                    this.state.colors[index].id !== "" &&
                    this.state.colors[index].id.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredColors.push(this.state.colors[index])
                } else if (
                    this.state.colors[index].value &&
                    this.state.colors[index].value !== "" &&
                    this.state.colors[index].value.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredColors.push(this.state.colors[index])
                }
            })
        }

        /** sizes */

        let filteredSizes = []
        if (this.state.sizes) {
            Object.keys(this.state.sizes).forEach((index) => {
                if (
                    this.state.sizes[index].name &&
                    this.state.sizes[index].name !== "" &&
                    this.state.sizes[index].name.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredSizes.push(this.state.sizes[index])
                } else if (
                    this.state.sizes[index].id &&
                    this.state.sizes[index].id !== "" &&
                    this.state.sizes[index].id.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredSizes.push(this.state.sizes[index])
                } else if (
                    this.state.sizes[index].value &&
                    this.state.sizes[index].value !== "" &&
                    this.state.sizes[index].value.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredSizes.push(this.state.sizes[index])
                }
            })
        }

        /** custom */

        let filteredCustom = []
        if (this.state.custom) {
            Object.keys(this.state.custom).forEach((index) => {
                if (
                    this.state.custom[index].name &&
                    this.state.custom[index].name !== "" &&
                    this.state.custom[index].name.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredCustom.push(this.state.custom[index])
                } else if (
                    this.state.custom[index].id &&
                    this.state.custom[index].id !== "" &&
                    this.state.custom[index].id.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredCustom.push(this.state.custom[index])
                } else if (
                    this.state.custom[index].value &&
                    this.state.custom[index].value !== "" &&
                    this.state.custom[index].value.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredCustom.push(this.state.custom[index])
                }
            })
        }

        /** fonts */

        let filteredFonts = []
        if (this.state.fonts && this.state.fonts.entities) {
            Object.keys(this.state.fonts.entities).forEach((index) => {

                let filteredFont = Object.assign({}, this.state.fonts.entities[index])

                if (filteredFont.tokens) {

                    let filteredFontTokens = []

                    Object.keys(filteredFont.tokens).forEach((i) => {

                        if (
                            filteredFont.tokens[i].value &&
                            filteredFont.tokens[i].value !== "" &&
                            filteredFont.tokens[i].value.toLowerCase().search(value.toLowerCase()) > -1
                        ) {
                            filteredFontTokens.push(filteredFont.tokens[i])
                        }
                        // } else if (
                        //     filteredFont.tokens[i].id &&
                        //     filteredFont.tokens[i].id !== "" &&
                        //     filteredFont.tokens[i].id.toLowerCase().search(value.toLowerCase()) > -1
                        // ) {
                        //     filteredFontTokens.push(filteredFont.tokens[i])
                        // }

                    })


                    filteredFont.tokens = filteredFontTokens
                }

                if (filteredFont.tokens && filteredFont.tokens.length > 0) {
                    filteredFonts.push(filteredFont)

                } else {

                    if (
                        filteredFont.value &&
                        filteredFont.value !== "" &&
                        filteredFont.value.toLowerCase().search(value.toLowerCase()) > -1
                    ) {
                        filteredFonts.push(filteredFont)
                    }
                    // } else if (
                    //     filteredFont.id &&
                    //     filteredFont.id !== "" &&
                    //     filteredFont.id.toLowerCase().search(value.toLowerCase()) > -1
                    // ) {

                    //     filteredFonts.push(filteredFont)

                    // }

                }
            })
        }

        /** components */

        let filteredComponents = []
        if (this.state.components && this.state.components.entities) {
            Object.keys(this.state.components.entities).forEach((index) => {
                if (
                    this.state.components.entities[index].name &&
                    this.state.components.entities[index].name !== "" &&
                    this.state.components.entities[index].name.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredComponents.push(this.state.components.entities[index])
                } else if (
                    this.state.components.entities[index].id &&
                    this.state.components.entities[index].id !== "" &&
                    this.state.components.entities[index].id.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredComponents.push(this.state.components.entities[index])
                }
            })
        }

        /** docs */

        let filteredDocs = []
        if (this.state.docs && this.state.docs.entities) {
            Object.keys(this.state.docs.entities).forEach((index) => {
                if (
                    this.state.docs.entities[index].name &&
                    this.state.docs.entities[index].name !== "" &&
                    this.state.docs.entities[index].name.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredDocs.push(this.state.docs.entities[index])
                } else if (
                    this.state.docs.entities[index].id &&
                    this.state.docs.entities[index].id !== "" &&
                    this.state.docs.entities[index].id.toLowerCase().search(value.toLowerCase()) > -1
                ) {
                    filteredDocs.push(this.state.docs.entities[index])
                }
            })
        }

        this.setState({
            filteredDocs: filteredDocs,
            filteredComponents: filteredComponents,
            filteredFonts: filteredFonts,
            filteredColors: filteredColors,
            filteredSizes: filteredSizes,
            filteredCustom: filteredCustom
        });

    }

    onApplyColorToBorder(value, alpha) {//@note ––––– onApplyColorToBorder
        editDocument((selection) => {
            selection.items.forEach(element => {
                if (
                    Utils.getElementType(element) === 'Text' ||
                    Utils.getElementType(element) === 'Rectangle' ||
                    Utils.getElementType(element) === 'Ellipse' ||
                    Utils.getElementType(element) === 'Path' ||
                    Utils.getElementType(element) === 'Line' ||
                    Utils.getElementType(element) === 'Polygon'
                ) {
                    let a = parseInt(alpha.replace('%', '')) / 100
                    if (value.length === 4) {
                        element.stroke = new Color(`${value.substr(0, 2)}${value.substr(1, 1)}${value.substr(2, 1)}${value.substr(2, 1)}${value.substr(3, 1)}${value.substr(3, 1)}`, a)
                        // } else if (value.length === 5) {
                        //     element.stroke = new Color(`${value.substr(0, 2)}${value.substr(1, 1)}${value.substr(2, 1)}${value.substr(2, 1)}${value.substr(3, 1)}${value.substr(3, 1)}`, `${value.substr(4, 1)}${value.substr(4, 1)}`)
                    } else if (value.length === 7) {
                        element.stroke = new Color(value, a)
                        // } else if (value.length === 9) {
                        //     element.stroke = new Color(value.substr(0, 7), value.substr(7, 2))
                    }
                }
            });
        })
    }
    onApplyColorToBody(value, alpha) {//@note ––––– onApplyColorToBody
        editDocument((selection) => {
            selection.items.forEach(element => {
                if (
                    Utils.getElementType(element) === 'Text' ||
                    Utils.getElementType(element) === 'Rectangle' ||
                    Utils.getElementType(element) === 'Ellipse' ||
                    Utils.getElementType(element) === 'Path' ||
                    Utils.getElementType(element) === 'Polygon'
                ) {
                    let a = parseInt(alpha.replace('%', '')) / 100
                    if (value.length === 4) {
                        element.fill = new Color(`${value.substr(0, 2)}${value.substr(1, 1)}${value.substr(2, 1)}${value.substr(2, 1)}${value.substr(3, 1)}${value.substr(3, 1)}`, a)
                        // } else if (value.length === 5) {
                        //     element.fill = new Color(`${value.substr(0, 2)}${value.substr(1, 1)}${value.substr(2, 1)}${value.substr(2, 1)}${value.substr(3, 1)}${value.substr(3, 1)}`, `${value.substr(4, 1)}${value.substr(4, 1)}`)
                    } else if (value.length === 7) {
                        element.fill = new Color(value, a)
                        // } else if (value.length === 9) {
                        //     element.fill = new Color(value.substr(0, 7), value.substr(7, 2))
                    }
                }
            });
        })
    }
    onApplySizeToWidth(value) {//@note ––––– onApplySizeToWidth
        editDocument((selection) => {
            selection.items.forEach(element => {
                if (
                    // Utils.getElementType(element) === 'Text' ||
                    Utils.getElementType(element) === 'Rectangle' ||
                    // Utils.getElementType(element) === 'Ellipse' ||
                    // Utils.getElementType(element) === 'Path' ||
                    Utils.getElementType(element) === 'Line' ||
                    Utils.getElementType(element) === 'Polygon'
                ) {
                    if (Utils.getElementType(element) === 'Line') {
                        element.strokeWidth = parseFloat(value)
                    } else {
                        element.width = parseFloat(value)
                    }
                }
            });
        })
    }
    onApplySizeToHeight(value) {//@note ––––– onApplySizeToHeight
        editDocument((selection) => {
            selection.items.forEach(element => {
                if (
                    // Utils.getElementType(element) === 'Text' ||
                    Utils.getElementType(element) === 'Rectangle' ||
                    // Utils.getElementType(element) === 'Ellipse' ||
                    // Utils.getElementType(element) === 'Path' ||
                    // Utils.getElementType(element) === 'Line' ||
                    Utils.getElementType(element) === 'Polygon'
                ) {
                    element.height = parseFloat(value)
                }
            });
        })
    }
    onApplyAllToFont(values) {//@note ––––– onApplyAllToFont
        editDocument((selection) => {
            // console.log('+++++++++++ onApplyAllToFont +++++++++++', values);
            selection.items.forEach(element => {
                if (Utils.getElementType(element) === 'Text') {
                    Object.keys(values).forEach((index) => {
                        if (values[index].value) {
                            if (values[index].key.toLowerCase() === 'size') {
                                element.fontSize = parseInt(values[index].value)
                            } else if (values[index].key.toLowerCase() === 'family') {
                                element.fontFamily = values[index].value
                            } else if (values[index].key.toLowerCase() === 'weight') {
                                element.fontStyle = values[index].value
                            }
                        }
                    })
                }
            });
        })
    }
    onApplySizeToFont(value) {//@note ––––– onApplySizeToFont
        editDocument((selection) => {
            selection.items.forEach(element => {
                if (Utils.getElementType(element) === 'Text') {
                    // element.styleRanges = parseInt(value)
                    element.fontSize = parseInt(value)
                }
            });
        })
    }
    onApplyStyleToFont(value) {//@note ––––– onApplyStyleToFont
        editDocument((selection) => {
            selection.items.forEach(element => {
                if (Utils.getElementType(element) === 'Text') {
                    // element.fontStyle = `${value.substr(0, 1).toUpperCase()}${value.substr(1, value.length - 1)}`
                    element.fontStyle = value
                }
            });
        })
    }
    onApplyFamilyToFont(value) {//@note ––––– onApplyFamilyToFont
        editDocument((selection) => {
            selection.items.forEach(element => {
                if (Utils.getElementType(element) === 'Text') {
                    // element.fontStyle = `${value.substr(0, 1).toUpperCase()}${value.substr(1, value.length - 1)}`
                    element.fontFamily = value
                }
            });
        })
    }
    onRenderDoc(value) {//@note ––––– onRenderDoc
        editDocument(() => {})
    }
    onBack(value) {//@note ––––– onBack
        packageFolder = null
        this.setState({
            loading: 'initializing',
        }, () => {
            this.setState({
                activeView: 'loader',
                dspPath: '',
                loading: null,
                dsp: null,
                dspSettingsName: null,
                dspSettingsPackageVersion: null,
                dspSettingsBuildStatusLabel: null,
                dspLastUpdatedBy: null,
                dspLastUpdated: null,
                components: null,
                filteredComponents: null,
                docs: null,
                filteredDocs: null,
                fonts: null,
                filteredFonts: null,
                colors: null,
                filteredColors: null,
                sizes: null,
                filteredSizes: null,
                custom: null,
                filteredCustom: null,
            }, () => {
                this.segmentPage('Loader')
            });
        });
    }

    async onReload(value) {//@note ––––– onReload
        this.setState({
            loading: 'loading-dsp'
        }, async () => {
            this.setState({
                dsp: null,
                dspSettingsName: null,
                dspSettingsPackageVersion: null,
                dspSettingsBuildStatusLabel: null,
                dspLastUpdatedBy: null,
                dspLastUpdated: null,
                components: null,
                filteredComponents: null,
                docs: null,
                filteredDocs: null,
                fonts: null,
                filteredFonts: null,
                colors: null,
                filteredColors: null,
                sizes: null,
                filteredSizes: null,
                custom: null,
                filteredCustom: null,
            }, async () => {
                await this.onLoadPackage()
            });
        });
    }

    onAlertClose(index) { //@note ––––– onAlertClose
        let notifications = this.state.notifications
        notifications.splice(index, 1)
        this.setState({
            notifications,
        })
    }

    onNotify(severity, text, timeout) {
        let notifications = this.state.notifications
        let id = Utils.guidSmall
        this.setState({
            notifications: [{ id: id, severity: severity, text: text }]
        })
        let _this = this
        setTimeout(() => {
            let nots = _this.state.notifications
            let i
            Object.keys(nots).forEach((index) => {
                if (nots[index].id === id) {
                    i = index
                }
            })
            nots.splice(i, 1)
            _this.setState({
                notifications: nots,
            })
        }, timeout);
    }

    render() { //@note ––––– render
        let notifications
        if (this.state.notifications && this.state.notifications.length > 0) {
            let notificationsItems = this.state.notifications.map((item, i) => {
                return (
                    <Alert
                        key={item.id}
                        width="100%"
                        height="auto"
                        severity={item.severity}
                        onClick={this.onAlertClose.bind(this, item.id)}
                    >
                        {item.text}
                    </Alert>
                )
            })
            notifications = (
                <div
                    className="ub-box ub-full-h ub-v-box ub-p-7"
                    style={{
                        position: 'fixed',
                        left: '0px',
                        right: '0px',
                        bottom: '0px',
                        height: 'auto',
                    }}
                >
                    {notificationsItems}
                </div>
            )
        }
        let content
        let loading

        if (this.state.loading === 'initializing') {
            loading = (
                <div className="ub-box ub-full-h ub-align-h-c-c">
                    <Info message="initializing" />
                    {notifications}
                </div>
            )
        } else if (this.state.loading === 'loading-dsp') {
            loading = (
                <div
                    className="ub-box ub-full-h ub-v-box ub-p-7"
                    style={{
                        position: 'fixed',
                        left: '0px',
                        right: '0px',
                        bottom: '0px',
                        height: 'auto',
                    }}
                >
                    <Info message="loading-dsp" />
                    {notifications}
                </div>
            )
        } else if (this.state.loading === 'loading-asset') {
            loading = (
                <div
                    className="ub-box ub-full-h ub-v-box ub-p-7"
                    style={{
                        position: 'fixed',
                        left: '0px',
                        right: '0px',
                        bottom: '0px',
                        height: 'auto',
                    }}
                >
                    <Info message="loading-asset" />
                    {notifications}
                </div>
            )
        }
        if (this.state.initialized === true) {
            if (this.state.activeView === 'loader') {
                content = (
                    <div className="ub-box ub-full ub-v-box">
                        <Loader
                            dspPath={this.state.dspPath}
                            loading={this.state.loading}
                            onLoadPackage={this.onLoadPackage.bind(this)}
                        />
                        {notifications}
                    </div>
                )
            } else if (this.state.activeView === 'home') {
                content = (
                    <div className="ub-box ub-full-h ub-flex-1 ub-v-box">
                        <Home
                            compWidth={this.state.compWidth}
                            selectedElementsTypes={this.state.selectedElementsTypes}
                            dspSettingsName={this.state.dspSettingsName}
                            dspSettingsPackageVersion={this.state.dspSettingsPackageVersion}
                            dspSettingsBuildStatusLabel={this.state.dspSettingsBuildStatusLabel}
                            dspLastUpdatedBy={this.state.dspLastUpdatedBy}
                            dspLastUpdated={this.state.dspLastUpdated}
                            components={this.state.filteredComponents}
                            docs={this.state.filteredDocs}
                            fonts={this.state.filteredFonts}
                            colors={this.state.filteredColors}
                            sizes={this.state.filteredSizes}
                            custom={this.state.filteredCustom}
                            onLoadAsset={this.onLoadAsset.bind(this)}
                            onApplyTextFilter={this.onApplyTextFilter.bind(this)}
                            onApplyColorToBorder={this.onApplyColorToBorder.bind(this)}
                            onApplyColorToBody={this.onApplyColorToBody.bind(this)}
                            onApplySizeToWidth={this.onApplySizeToWidth.bind(this)}
                            onApplySizeToHeight={this.onApplySizeToHeight.bind(this)}
                            onApplyAllToFont={this.onApplyAllToFont.bind(this)}
                            onApplySizeToFont={this.onApplySizeToFont.bind(this)}
                            onApplyStyleToFont={this.onApplyStyleToFont.bind(this)}
                            onApplyFamilyToFont={this.onApplyFamilyToFont.bind(this)}
                            onRenderDoc={this.onRenderDoc.bind(this)}
                            onBack={this.onBack.bind(this)}
                            onReload={this.onReload.bind(this)}
                            onNotify={this.onNotify.bind(this)}
                        />
                        {notifications}
                    </div>
                )
            }
        }
        return <panel className="panel">
            <div className="ub-box ub-full ub-align-v-t-l">
                {content}
                {loading}
            </div>
        </panel>
    }
}

App.propTypes = {
    onInform: PropTypes.func,
    onShowCreateTiles: PropTypes.func,
}

module.exports = App
