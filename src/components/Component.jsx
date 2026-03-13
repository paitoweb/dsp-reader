const PropTypes = require('prop-types')
const React = require('react')
require('./code.css')

const { editDocument } = window.require('application')
const clipboard = window.require("clipboard");

const { Box, Spacer, Button } = require('@fabricio.farias/uibox-xd')
const _utils = require('../util/utils')
// const hljs = require('../util/highlight.min.js');

const Lazy = require('./Lazy')

class Component extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            loading: false,
            opened: false,
            description: null,
            preview: null,
            copied: null,
        }
    }
    componentDidMount() {
        // if (this.props.asset) {
        //     console.log('+++++++++++ aqui +++++++++++', this.props.asset.name);
        //     this.awaitImage(`asset-${Date.now()}`)
        // }
    }

    // async awaitImage(name) {
    //     console.log('+++++++++++ 1 +++++++++++', this.props.asset.name);
    //     // let cont = document.querySelector('.webview-container')
    //     let cont = this.webviewContainer
    //     if (cont) {
    //         console.log('+++++++++++ 3 +++++++++++', this.props.asset.name, cont.getBoundingClientRect());
    //         let img = document.querySelector(`#${name}`)
    //         if (!img) {

    //             img = document.createElement('img')
    //             img.id = `${name}`
    //             img.src = `file://${this.props.asset.nativePath}`
    //             console.log('+++++++++++ `file://${this.props.asset.nativePath}` +++++++++++', `file://${this.props.asset.nativePath}`);
    //             // img.style.width = 'auto'
    //             // img.style.height = 'auto'
    //             img.style.maxWidth = '100%'
    //             img.style.maxHeight = '100%'
    //             // img.style.visibility = 'hidden'
    //             cont.appendChild(img)

    //         }

    //         console.log('+++++++++++ img.getBoundingClientRect() +++++++++++', img.getBoundingClientRect());
    //         if (img.getBoundingClientRect()._width > 0 && img.getBoundingClientRect()._height > 0) {
    //             console.log('+++++++++++ A +++++++++++', img.parentElement.getBoundingClientRect());
    //             console.log('+++++++++++ B +++++++++++', img.offsetParent.getBoundingClientRect());
    //             this.awaitWebview(name)
    //         } else {
    //             await _utils.awaiter(500)
    //             await this.awaitImage(name)
    //         }
    //     } else {
    //         console.log('+++++++++++ 2 +++++++++++', this.props.asset.name);
    //         await _utils.awaiter(500)
    //         await this.awaitImage(name)
    //     }
    // }

    // async awaitWebview(name) {
    //     console.log('+++++++++++ 4 +++++++++++', this.props.asset.name);
    //     // let cont = document.querySelector('.webview-container')
    //     let cont = this.webviewContainer
    //     let img = document.querySelector(`#${name}`)
    //     if (cont && img) {
    //         console.log('+++++++++++ text +++++++++++', this.props.asset.name, img.getBoundingClientRect());
    //         console.log('+++++++++++ C +++++++++++', img.parentElement.getBoundingClientRect());
    //         console.log('+++++++++++ D +++++++++++', img.offsetParent.getBoundingClientRect());
    //         console.log('+++++++++++ E +++++++++++', img.id);
    //         console.log('+++++++++++ F +++++++++++', cont.id);

    //         // let img = document.querySelector(`#${name}`)
    //         img.style.display = 'none'
    //         let _width = img.getBoundingClientRect()._width
    //         let _height = img.getBoundingClientRect()._height

    //         // cont.removeChild(img)

    //         // // cont.innerHTML = `<webview slot="content" src="./mainStage.html" autosize="on" preload="./preload.js" minwidth="200" minheight="200" nodeintegration></webview>`
    //         // cont.innerHTML = `<webview src="file://${this.props.asset.nativePath}" height="auto" autosize="on" minheight="10" nodeintegration></webview>`

    //         let webview = document.createElement('webview')
    //         // webview.style.maxWidth = '100%'
    //         // webview.style.maxHeight = '100%'
    //         // webview.maxwidth = '100%'
    //         // webview.maxheight = '100%'
    //         webview.width = _width
    //         webview.height = _height
    //         webview.src = `file://${this.props.asset.nativePath}`
    //         // webview.autosize = 'on'
    //         cont.appendChild(webview)
    //     } else {
    //         await _utils.awaiter(500)
    //         await this.awaitWebview(name)
    //     }
    // }

    async onOpen(id, name) {
        // if (this.state.copied) {
        //     console.log('+++++++++++ JA ESTAVA COPIADO +++++++++++', this.state.copied);
        //     let preview
        //     if (!this.state.opened) {
        //         console.log('+++++++++++ ABRINDO +++++++++++');
        //         preview = <div className="code" dangerouslySetInnerHTML={{ __html: this.state.copied }} />
        //     }
        //     this.setState({
        //         opened: !this.state.opened,
        //         preview: preview
        //     });
        // } else {
        //     if (!this.state.opened) {
        //         editDocument(async (selection) => {
        //             await this.props.onLoadAsset(id)
        //                 .then((svg) => {
        //                     console.log('+++++++++++ SVG RETURNED +++++++++++', svg);
        //                     let preview
        //                     if (svg) {
        //                         // <div className="code" dangerouslySetInnerHTML={{ __html: svg }} />
        //                         preview = <div className="code" dangerouslySetInnerHTML={{ __html: svg }} />
        //                     }
        //                     this.setState({
        //                         opened: !this.state.opened,
        //                         preview: preview,
        //                     });
        //                 })
        //         })
        //     } else {
        //         console.log('+++++++++++ FECHANDO +++++++++++');
        //         this.setState({
        //             opened: !this.state.opened,
        //         });
        //     }
        // }


        if (!this.state.opened) {

            if (this.props.description && this.props.description !== '') {

                this.setState({
                    loading: true,
                }, async () => {
                    await _utils.awaiter(500)
                    let description
                    description = <div className="code" dangerouslySetInnerHTML={{ __html: _utils.toMarkdown(this.props.description) }} />
                    this.setState({
                        opened: !this.state.opened,
                        description,
                        loading: false,
                    });
                });

            } else {

                this.setState({
                    opened: !this.state.opened,
                    description: null,
                    loading: false,
                });

            }

        } else {

            this.setState({
                opened: !this.state.opened,
                description: null,
                loading: false,
            });

        }

    }

    async copyAsset(id, name) {
        // if (this.state.copied) {
        //     // console.log('+++++++++++ JA ESTAVA COPIADO +++++++++++', this.state.copied);
        //     clipboard.copyText(this.state.copied);
        //     this.props.onNotify('info', `The "${name}" value has been copied to clipboard`, 3000)
        // } else {
        //     editDocument(async (selection) => {
        //         await this.props.onLoadAsset(id)
        //             .then((svg) => {
        //                 // console.log('+++++++++++ SVG RETURNED +++++++++++', svg);
        //                 if (svg) {
        //                     clipboard.copyText(svg);
        //                     this.props.onNotify('info', `The "${name}" value has been copied to clipboard`, 3000)
        //                     this.setState({
        //                         copied: svg
        //                     });
        //                 }
        //             })
        //     })
        // }

        this.props.onLoadAsset(id, name)
    }

    render() {

        if (this.state.loading === true) {
            return <div
                className="ub-box ub-full-h ub-align-v-t-l ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-b-10 ub-m-t-5"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
            >
                <div
                    className="ub-box ub-full-h ub-align-v-c-c"
                    style={{
                        height: '80px',
                    }}
                >
                    <div className="ub-box ub-align-v-c-c ub-p-10">
                        <img
                            src="../../images/loading.gif"
                            style={{ height: '10px' }}
                        />
                    </div>
                </div>
            </div>
        }


        let id = this.props.id
        let name = id
        if (this.props.name && this.props.name !== '') {
            name = this.props.name
        }

        let tags
        if (this.props.tags && this.props.tags.length > 0) {
            tags = this.props.tags.join(', ')
        }
        let relatedEntityIds
        if (this.props.relatedEntityIds && this.props.relatedEntityIds.length > 0) {
            relatedEntityIds = this.props.relatedEntityIds.join(', ')
        }

        let description
        if (this.props.description && this.props.description !== '') {
            let mark = _utils.toMarkdown(this.props.description)
            description = <div className="code" dangerouslySetInnerHTML={{ __html: mark }} />
        }

        let extComAdobeCclib
        if (this.props.extComAdobeCclib) {
            extComAdobeCclib = <a title="Open the source library" href={this.props.extComAdobeCclib.source}>
                <img src="../../images/Icon-source.png" />
            </a>
        }


        let insertSvg

        if (this.props.asset) {
            insertSvg = <Button
                title="Copy SVG asset to clipboard"
                quiet={true}
                width="auto"
                onClick={this.copyAsset.bind(this, id, name)}
            >
                <img src="../../images/Icon-copy.png" />
            </Button>
        }

        let content
        if (this.state.opened === false) {
            content = <div className="ub-box ub-full-h ub-align-v-t-l">
                <div className="ub-box ub-full-h ub-align-h-t-l">
                    <div
                        className="ub-box ub-align-h-c-c ub-m-t-2 ub-m-r-5"
                        style={{ width: '12px', height: '12px' }}
                    >
                        <img
                            className=""
                            src="../../images/icon-closed.png"
                            style={{ opacity: 0.6, cursor: 'pointer' }}
                            onClick={this.onOpen.bind(this, id, name)}
                        />
                    </div>
                    <div className="ub-box ub-flex-1 ub-align-v-t-l">
                        <div
                            className="ub-p-t-0 ub-p-b-0 ub-p-r-10 ub-fc-gray-800 ub-fw-600 ub-fs-75"
                            style={{ cursor: 'pointer' }}
                            onClick={this.onOpen.bind(this)}
                        >
                            {name}
                        </div>
                    </div>
                </div>
                <div
                    ref={(elem) => {
                        this.webviewContainer = elem
                    }}
                    className='webview-container'
                    style={{
                        display: 'block',
                        width: 'auto',
                        height: 'auto',
                    }}></div>
                <Spacer direction="v" size="10px" />
                <Box
                    width="100%"
                    space="0px"
                    padding="0px 0px 0px 0px"
                    direction="h"
                    align="c-r"
                    wrap={true}
                >
                    {extComAdobeCclib}
                    <Spacer flex="1" />
                    {insertSvg}
                </Box>
            </div>
        } else {
            content = <div className="ub-box ub-full-h ub-align-v-t-l">
                <div className="ub-box ub-full-h ub-align-h-t-l">
                    <div
                        className="ub-box ub-align-h-c-c ub-m-t-2 ub-m-r-5"
                        style={{ width: '12px', height: '12px' }}
                    >
                        <img
                            className=""
                            src="../../images/icon-opened.png"
                            style={{ opacity: 0.6, cursor: 'pointer' }}
                            onClick={this.onOpen.bind(this)}
                        />
                    </div>
                    <div className="ub-box ub-flex-1 ub-align-v-t-l">
                        <div
                            className="ub-p-t-0 ub-p-b-0 ub-p-r-10 ub-fc-gray-800 ub-fw-600 ub-fs-75"
                            style={{ cursor: 'pointer' }}
                            onClick={this.onOpen.bind(this)}
                        >
                            {name}
                        </div>
                    </div>
                </div>
                <Spacer direction="v" size="10px" />
                <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-3">
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{this.state.preview}</div>
                </div>
                <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-3">
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{this.state.description}</div>
                </div>
                <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                    <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">RELATED</div>
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{relatedEntityIds}</div>
                </div>
                <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                    <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">TAGS</div>
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{tags}</div>
                </div>
                <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                    <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">LAST UPDATE</div>
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3" style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>{this.props.lastUpdatedBy} - {this.props.lastUpdated}</div>
                </div>
                <Spacer direction="v" size="15px" />
                <Box
                    width="100%"
                    space="0px"
                    padding="0px 0px 0px 0px"
                    direction="h"
                    align="c-r"
                    wrap={true}
                >
                    {extComAdobeCclib}
                    <Spacer flex="1" />
                    {insertSvg}
                </Box>
            </div>
        }

        return (
            <div
                className="ub-box ub-full-h ub-align-v-t-l ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-b-10 ub-m-t-5"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
            >
                <Lazy name={name} opened={this.state.opened}>
                    {content}
                </Lazy>
            </div>
        )
    }
}

Component.propTypes = {
    description: PropTypes.string,
    id: PropTypes.string,
    lastUpdated: PropTypes.string,
    lastUpdatedBy: PropTypes.string,
    name: PropTypes.string,
    onRenderDoc: PropTypes.func,
    relatedEntityIds: PropTypes.array,
    tags: PropTypes.array
}
Component.defaultProps = {
}

module.exports = Component
