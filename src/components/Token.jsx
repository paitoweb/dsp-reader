const PropTypes = require('prop-types')
const React = require('react')
require('./code.css')

const { Box, Divider, Button, Spacer } = require('@fabricio.farias/uibox-xd')

const Lazy = require('./Lazy')

const _utils = require('../util/utils')

class Token extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            loading: false,
            opened: false,
            description: null,
        }
    }

    onOpen() {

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

    render() {
        // <div className="ub-p-t-6 ub-p-b-6 ub-p-l-10 ub-p-r-10 ub-bw-1 ub-bc-gray-300 ub-br-3 ub-bg-gray-75 ub-fs-25 ub-fc-gray-500 ub-fw-500 token-type-box">
        //                 {this.props.type}
        //             </div>

        // console.log('+++++++++++ compWidth +++++++++++', this.props.compWidth);

        if (this.state.loading === true) {
            return <div
                className="ub-box ub-align-v-t-l ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-b-10 ub-m-t-5"
                style={{ width: '220px', backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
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
        let value = this.props.value
        let classeValue = this.props.aliases
        // console.log('+++++++++++ aliases +++++++++++', this.props.aliases);
        let classe = 'ALIASES'
        if (this.props.type === 'alias') {
            // console.log('+++++++++++ ALIAS HERE +++++++++++', this.props.value);
            classe = 'SOURCE'
            classeValue = this.props.value
            value = this.props.sourceValue
        }

        let applyToBorder
        let applyToBody
        let applySizeWidth
        let applySizeHeight
        let applyFontSize
        let applyFont
        let colorBox;
        let typeBox;
        let alpha
        if (this.props.type === 'color' || this.props.sourceType === 'color') {
            alpha = '100%'
            // console.log('+++++++++++ text +++++++++++', parseFloat((parseInt(value.substr(7, 2), 16) / 255) * 100).toFixed(0));
            if (value.length === 9) {
                alpha = `${parseFloat((parseInt(value.substr(7, 2), 16) / 255) * 100).toFixed(0)}%`
            } else if (value.length === 5) {
                value = `${value.substr(0, 2)}${value.substr(1, 1)}${value.substr(2, 1)}${value.substr(2, 1)}${value.substr(3, 1)}${value.substr(3, 1)}${value.substr(4, 1)}${value.substr(4, 1)}`
                alpha = `${parseFloat((parseInt(value.substr(7, 2), 16) / 255) * 100).toFixed(0)}%`
            }
            if (this.props.type === 'alias') {
                typeBox = <div
                    className="ub-box ub-align-h-c-c ub-bw-1 ub-bc-gray-300 ub-br-3 ub-m-l-0 ub-fc-gray-600 ub-bg-gray-50 ub-p-3"
                    style={{
                        // minWidth: '40px',
                        width: '100%',
                        height: 'auto',
                        overflow: 'hidden',
                        fontSize: '9px'
                    }}
                >
                    <div>ALIAS</div>
                </div>
            } else {
                typeBox = <div
                    className="ub-box ub-align-h-c-c ub-bw-1 ub-bc-gray-300 ub-br-3 ub-m-l-0 ub-fc-gray-600 ub-bg-gray-50 ub-p-3"
                    style={{
                        // minWidth: '40px',
                        width: '100%',
                        height: 'auto',
                        overflow: 'hidden',
                        fontSize: '9px'
                    }}
                >
                    <div>COLOR</div>
                </div>
            }
            colorBox = <div
                className="ub-bw-1 ub-bc-gray-300 ub-br-3 ub-m-l-0 ub-m-r-8"
                style={{
                    width: '28px',
                    minWidth: '18px',
                    height: '14px',
                    backgroundImage: `url('../../images/bg-alpha.png')`,
                    overflow: 'hidden',
                    // border: this.props.type === 'alias' ? 'dotted 1px #999999' : 'none',
                }}
            >
                <div style={{
                    marginTop: '-5px',
                    width: '28px',
                    height: '14px',
                    borderRadius: '3px',
                    backgroundColor: value
                }}></div>
            </div>;
            value = value.substr(0, 7)
            let applyToBorderDisabled = true
            let applyToBodyDisabled = true
            // console.log('+++++++++++ token elem type +++++++++++', this.props.selectedElementsTypes);
            if (this.props.selectedElementsTypes && this.props.selectedElementsTypes.length > 0) {
                Object.keys(this.props.selectedElementsTypes).forEach((index) => {
                    if (
                        this.props.selectedElementsTypes[index] === 'Text' ||
                        this.props.selectedElementsTypes[index] === 'Rectangle' ||
                        this.props.selectedElementsTypes[index] === 'Ellipse' ||
                        this.props.selectedElementsTypes[index] === 'Path' ||
                        this.props.selectedElementsTypes[index] === 'Line' ||
                        this.props.selectedElementsTypes[index] === 'Polygon'
                    ) {
                        applyToBorderDisabled = false
                        if (this.props.selectedElementsTypes[index] !== 'Line') {
                            applyToBodyDisabled = false
                        }
                    }
                })
            }
            applyToBorder = <div
                style={{
                    opacity: applyToBorderDisabled === true ? 0.5 : 1
                }}
            ><Button
                title="Apply color on border"
                quiet={true}
                width="auto"
                disabled={applyToBorderDisabled}
                onClick={() => {
                    if (this.props.class === 'alias') {
                        this.props.onApplyColorToBorder(this.props.sourceValue, alpha)
                    } else {
                        this.props.onApplyColorToBorder(value, alpha)
                    }
                }}
            >
                    <img src="../../images/Icon-fill-border.png" />
                </Button>
            </div>
            applyToBody = <div
                style={{
                    opacity: applyToBodyDisabled === true ? 0.5 : 1
                }}
            ><Button
                title="Apply color on fill"
                quiet={true}
                width="auto"
                disabled={applyToBodyDisabled}
                onClick={() => {
                    if (this.props.class === 'alias') {
                        this.props.onApplyColorToBody(this.props.sourceValue, alpha)
                    } else {
                        this.props.onApplyColorToBody(value, alpha)
                    }
                }}
            >
                    <img
                        src="../../images/Icon-fill-body.png"
                        style={{
                            opacity: applyToBodyDisabled === true ? 0.5 : 1
                        }}
                    />
                </Button>
            </div>
        } else if (this.props.type === 'size' || this.props.sourceType === 'size') {
            // typeBox = <div className="ub-fs-25 ub-fc-gray-500">SIZE</div>
            if (this.props.type === 'alias') {
                typeBox = <div className="ub-box ub-align-h-c-c ub-bw-1 ub-bc-gray-300 ub-br-3 ub-m-l-0 ub-fc-gray-600 ub-bg-gray-50 ub-p-3" style={{
                    width: 'auto',
                    height: 'auto',
                    overflow: 'hidden',
                    fontSize: '9px'
                }}>
                    <div>ALIAS</div>
                </div>
            } else {
                typeBox = <div className="ub-box ub-align-h-c-c ub-bw-1 ub-bc-gray-300 ub-br-3 ub-m-l-0 ub-fc-gray-600 ub-bg-gray-50 ub-p-3" style={{
                    width: 'auto',
                    height: 'auto',
                    overflow: 'hidden',
                    fontSize: '9px'
                }}>
                    <div>SIZE</div>
                </div>;
            }
            let applySizeWidthDisabled = true
            let applySizeHeightDisabled = true
            let applyFontSizeDisabled = true
            if (this.props.selectedElementsTypes && this.props.selectedElementsTypes.length > 0) {
                Object.keys(this.props.selectedElementsTypes).forEach((index) => {
                    if (
                        this.props.selectedElementsTypes[index] === 'Text' ||
                        this.props.selectedElementsTypes[index] === 'Rectangle' ||
                        // this.props.selectedElementsTypes[index] === 'Ellipse' ||
                        // this.props.selectedElementsTypes[index] === 'Path' ||
                        this.props.selectedElementsTypes[index] === 'Line' ||
                        this.props.selectedElementsTypes[index] === 'Polygon'
                    ) {
                        if (this.props.selectedElementsTypes[index] === 'Text') {
                            applyFontSizeDisabled = false
                        }
                        if (
                            this.props.selectedElementsTypes[index] !== 'Line' &&
                            this.props.selectedElementsTypes[index] !== 'Text'
                        ) {
                            applySizeHeightDisabled = false
                        }
                        if (this.props.selectedElementsTypes[index] !== 'Text') {
                            applySizeWidthDisabled = false
                        }
                    }
                })
            }
            applySizeWidth = <div
                style={{
                    opacity: applySizeWidthDisabled === true ? 0.5 : 1
                }}
            ><Button
                title="Apply to width"
                quiet={true}
                width="auto"
                disabled={applySizeWidthDisabled}
                onClick={() => {
                    if (this.props.class === 'alias') {
                        this.props.onApplySizeToWidth(this.props.sourceValue)
                    } else {
                        this.props.onApplySizeToWidth(value)
                    }
                }}
            >
                    <img src="../../images/Icon-size-width.png" />
                </Button>
            </div>
            applySizeHeight = <div
                style={{
                    opacity: applySizeHeightDisabled === true ? 0.5 : 1
                }}
            ><Button
                title="Apply to height"
                quiet={true}
                width="auto"
                disabled={applySizeHeightDisabled}
                onClick={() => {
                    if (this.props.class === 'alias') {
                        this.props.onApplySizeToHeight(this.props.sourceValue)
                    } else {
                        this.props.onApplySizeToHeight(value)
                    }
                }}
            >
                    <img
                        src="../../images/Icon-size-height.png"
                        style={{
                            opacity: applySizeHeightDisabled === true ? 0.5 : 1
                        }}
                    />
                </Button>
            </div>
            applyFontSize = <div
                style={{
                    opacity: applyFontSizeDisabled === true ? 0.5 : 1
                }}
            ><Button
                title="Apply on font size"
                quiet={true}
                width="auto"
                disabled={applyFontSizeDisabled}
                onClick={() => {
                    if (this.props.class === 'alias') {
                        this.props.onApplySizeToFont(this.props.sourceValue)
                    } else {
                        this.props.onApplySizeToFont(value)
                    }
                }}
            >
                    <img
                        src="../../images/Icon-font-size.png"
                        style={{
                            opacity: applyFontSizeDisabled === true ? 0.5 : 1
                        }}
                    />
                </Button>
            </div>
        } else if (this.props.type === 'custom' || this.props.sourceType === 'custom') {
            // typeBox = <div className="ub-fs-25 ub-fc-gray-500">CUSTOM</div>
            if (this.props.type === 'alias') {
                typeBox = <div className="ub-box ub-align-h-c-c ub-bw-1 ub-bc-gray-300 ub-br-3 ub-m-l-0 ub-fc-gray-600 ub-bg-gray-50 ub-p-3" style={{
                    width: 'auto',
                    height: 'auto',
                    overflow: 'hidden',
                    fontSize: '9px'
                }}>
                    <div>ALIAS</div>
                </div>
            } else {
                typeBox = <div className="ub-box ub-align-h-c-c ub-bw-1 ub-bc-gray-300 ub-br-3 ub-m-l-0 ub-fc-gray-600 ub-bg-gray-50 ub-p-3" style={{
                    width: 'auto',
                    height: 'auto',
                    overflow: 'hidden',
                    fontSize: '9px'
                }}>
                    <div>CUSTOM</div>
                </div>;
            }
            let applyFontFunction
            let applyFontDisabled = true
            if (this.props.selectedElementsTypes && this.props.selectedElementsTypes.length > 0) {
                Object.keys(this.props.selectedElementsTypes).forEach((index) => {
                    if (
                        this.props.selectedElementsTypes[index] === 'Text'
                    ) {
                        // let styleValue
                        // if (this.props.class === 'alias') {
                        //     styleValue = this.props.sourceValue
                        // } else {
                        //     styleValue = value
                        // }
                        // if (
                        //     styleValue.toLowerCase().search('bold') > -1 ||
                        //     styleValue.toLowerCase().search('italic') > -1 ||
                        //     styleValue.toLowerCase().search('black') > -1 ||
                        //     styleValue.toLowerCase().search('medium') > -1 ||
                        //     styleValue.toLowerCase().search('condensed') > -1 ||
                        //     styleValue.toLowerCase().search('light') > -1 ||
                        //     styleValue.toLowerCase().search('regular') > -1
                        // ) {
                        //     applyFontDisabled = false
                        // }
                        if (
                            this.props.id.toLowerCase().search('weight') > -1 ||
                            this.props.id.toLowerCase().search('style') > -1
                        ) {
                            applyFontDisabled = false
                            applyFontFunction = 'style'
                        } else if (this.props.id.toLowerCase().search('family') > -1) {
                            applyFontDisabled = false
                            applyFontFunction = 'family'
                        }
                    }
                })
            }
            applyFont = <div
                style={{
                    opacity: applyFontDisabled === true ? 0.5 : 1
                }}
            ><Button
                title="Apply to font"
                quiet={true}
                width="auto"
                disabled={applyFontDisabled}
                onClick={() => {
                    if (applyFontFunction === 'style') {
                        if (this.props.class === 'alias') {
                            this.props.onApplyStyleToFont(this.props.sourceValue)
                        } else {
                            this.props.onApplyStyleToFont(value)
                        }
                    } else if (applyFontFunction === 'family') {
                        if (this.props.class === 'alias') {
                            this.props.onApplyFamilyToFont(this.props.sourceValue)
                        } else {
                            this.props.onApplyFamilyToFont(value)
                        }
                    }
                }}
            >
                    <img
                        src="../../images/Icon-font.png"
                        style={{
                            opacity: applyFontDisabled === true ? 0.5 : 1
                        }}
                    />
                </Button>
            </div>
        }


        let tags
        if (this.props.tags && this.props.tags.length > 0) {
            tags = this.props.tags.join(', ')
        }

        let extComAdobeCclib
        if (this.props.extComAdobeCclib) {
            extComAdobeCclib = <a title="Open the source library" href={this.props.extComAdobeCclib.source}>
                <img src="../../images/Icon-source.png" />
            </a>
        } else {
            // extComAdobeCclib = <div title="Open the source library" style={{ opacity: 0.4 }}>
            //     <img src="../../images/Icon-source.png" />
            // </div>
        }

        let copy = <Button
            title="Copy to clipboard"
            quiet={true}
            width="auto"
            onClick={() => {
                // console.log('+++++++++++ COPY TO CLIPBOARD +++++++++++');
                let clipboard = window.require("clipboard");
                if (this.props.type === 'color' && this.props.class === 'alias') {
                    clipboard.copyText(this.props.sourceValue);
                } else {
                    clipboard.copyText(value);
                }
                this.props.onNotify('info', `The "${name}" value has been copied to clipboard`, 3000)
            }}
        >
            <img src="../../images/Icon-copy.png" />
        </Button>

        let invisible = <span style={{ opacity: 0 }}> </span>
        let mainContent
        if (this.props.compactMode === true && this.state.opened === false) {
            if (this.props.type !== 'color' && this.props.type !== 'size' && this.props.type !== 'custom') {
                mainContent = <div className="ub-box ub-full-h ub-align-h-c-l ub-m-t-10 ub-m-b-3">
                    <div style={{
                        minWidth: '40px',
                        width: 'auto',
                        height: 'auto',
                        overflow: 'hidden',
                        fontSize: '9px',
                        marginRight: '8px'
                    }}>
                        {typeBox}
                    </div>
                    {colorBox}
                    <div className="ub-fs-50 ub-fc-gray-800 ub-fw-700 ub-m-l-0">{value}</div>
                    <div className="ub-fs-50 ub-fc-gray-600 ub-m-l-8">{alpha}</div>
                </div>
            }
        } else {
            mainContent = <div className="ub-box ub-full-h ub-align-h-c-l ub-m-t-10 ub-m-b-3">
                <div style={{
                    minWidth: '40px',
                    width: 'auto',
                    height: 'auto',
                    overflow: 'hidden',
                    fontSize: '9px',
                    marginRight: '8px'
                }}>
                    {typeBox}
                </div>
                {colorBox}
                <div className="ub-fs-50 ub-fc-gray-800 ub-fw-700 ub-m-l-0">{value}</div>
                <div className="ub-fs-50 ub-fc-gray-600 ub-m-l-8">{alpha}</div>
            </div>
            if (this.props.compWidth && this.props.compWidth < 200) {
                invisible = null
                mainContent = <div
                    className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10 ub-m-b-3"
                    style={{
                        overflow: 'hidden',
                        // minWidth: '170px'
                    }}
                >
                    <div className="ub-box ub-full-h ub-align-h-c-l ub-m-0 ub-m-t-0 ub-m-b-0">
                        <div style={{
                            // minWidth: '40px',
                            minWidth: '100%',
                            // width: 'auto',
                            height: 'auto',
                            overflow: 'hidden',
                            fontSize: '9px'
                        }}>
                            {typeBox}
                        </div>
                    </div>
                    <div className="ub-box ub-full-h ub-align-h-c-l ub-m-0 ub-m-t-10 ub-m-b-3">
                        {colorBox}
                        <div className="ub-fs-50 ub-fc-gray-800 ub-fw-700 ub-m-l-0">{value}</div>
                        <div className="ub-fs-50 ub-fc-gray-600 ub-m-l-8">{alpha}</div>
                    </div>
                </div>
            }
        }

        let content

        if (this.props.compactMode === true && this.state.opened === false) {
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
                            onClick={this.onOpen.bind(this)}
                        />
                    </div>
                    <div className="ub-box ub-flex-1 ub-align-v-t-l">
                        <div
                            className="ub-p-t-0 ub-p-b-0 ub-p-r-10 ub-fc-gray-800 ub-fw-600 ub-fs-75"
                            style={{ cursor: 'pointer' }}
                            onClick={this.onOpen.bind(this)}
                        >
                            {name}{invisible}
                        </div>
                    </div>
                </div>
                {mainContent}
            </div>
        } else {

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
                                onClick={this.onOpen.bind(this)}
                            />
                        </div>
                        <div className="ub-box ub-flex-1 ub-align-v-t-l">
                            <div
                                className="ub-p-t-0 ub-p-b-0 ub-p-r-10 ub-fc-gray-800 ub-fw-600 ub-fs-75"
                                style={{ cursor: 'pointer' }}
                                onClick={this.onOpen.bind(this)}
                            >
                                {name}{invisible}
                            </div>
                        </div>
                    </div>
                    {mainContent}
                    <Spacer direction="v" size="5px" />
                    <Divider />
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
                        {copy}
                        {applyToBorder}
                        {applyToBody}
                        {applySizeWidth}
                        {applySizeHeight}
                        {applyFontSize}
                        {applyFont}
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
                                {name}{invisible}
                            </div>
                        </div>
                    </div>
                    {mainContent}
                    {this.state.description ? <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-3">
                        <Spacer direction="v" size="10px" />
                        <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{this.state.description}</div>
                    </div> : ''}
                    <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                        <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">CLASS</div>
                        <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{this.props.class}</div>
                    </div>
                    {classeValue ? <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                        <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">{classe}</div>
                        <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{classeValue}</div>
                    </div> : ''}
                    {tags ? <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                        <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">TAGS</div>
                        <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{tags}</div>
                    </div> : ''}
                    {this.props.lastUpdatedBy || this.props.lastUpdated ? <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                        <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">LAST UPDATE</div>
                        <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3" style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>{this.props.lastUpdatedBy} - {this.props.lastUpdated}</div>
                    </div> : ''}
                    <Spacer direction="v" size="5px" />
                    <Divider />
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
                        {copy}
                        {applyToBorder}
                        {applyToBody}
                        {applySizeWidth}
                        {applySizeHeight}
                        {applyFontSize}
                        {applyFont}
                        {/* <button uxp-quiet="true" disabled={true}>A</button> */}
                        {/* <button uxp-quiet="true" disabled="true">B</button> */}
                        {/* <button disabled={true} uxp-variant="action"><img src="../../images/Icon-font-size.png" /></button>
                    <button uxp-quiet="true" uxp-variant="action" disabled={true}><img src="../../images/Icon-font-size.png" /></button>
                    <button disabled={true} uxp-variant="secondary"><img src="../../images/Icon-font-size.png" /></button>
                    <button uxp-quiet="true" uxp-variant="secondary" disabled={true}><img src="../../images/Icon-font-size.png" /></button> */}
                    </Box>
                </div>
            }

        }

        // console.log('+++++++++++ text +++++++++++', this.props.type, this.props.sourceType, this.props.name);
        if (this.props.compactMode === true && this.state.opened === false) {
            if (this.props.type === 'color' || this.props.sourceType === 'color') {
                return <div
                    ref={(elem) => {
                        this.container = elem
                    }}
                    title={this.props.name}
                    style={{
                        width: 'auto',
                        cursor: 'pointer',
                        marginRight: '0px',
                        marginBottom: '7px',
                        marginTop: '5px',
                        wordWrap: 'break-word',
                        overflowWrap: 'break-word',
                        wordBreak: 'break-word'
                    }}
                    onClick={this.onOpen.bind(this)}
                >
                    {colorBox}
                </div>
            } else if (this.props.type === 'size' || this.props.sourceType === 'size') {
                return <div
                    ref={(elem) => {
                        this.container = elem
                    }}
                    title={this.props.name}
                    style={{
                        width: 'auto',
                        cursor: 'pointer',
                        marginRight: '0px',
                        marginBottom: '7px',
                        marginTop: '5px',
                        wordWrap: 'break-word',
                        overflowWrap: 'break-word',
                        wordBreak: 'break-word'
                    }}
                    onClick={this.onOpen.bind(this)}
                >
                    <div
                        className="ub-box ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-r-5 ub-p-8 ub-bg-gray-50"
                        style={{ width: 'auto', backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                    >
                        <div className="ub-fs-50 ub-fc-gray-800 ub-fw-700 ub-m-l-0">{value}</div>
                    </div>
                </div>
            } else if (this.props.type === 'custom' || this.props.sourceType === 'custom') {
                return <div
                    ref={(elem) => {
                        this.container = elem
                    }}
                    title={this.props.name}
                    style={{
                        width: 'auto',
                        cursor: 'pointer',
                        marginRight: '0px',
                        marginBottom: '7px',
                        marginTop: '5px',
                        wordWrap: 'break-word',
                        overflowWrap: 'break-word',
                        wordBreak: 'break-word'
                    }}
                    onClick={this.onOpen.bind(this)}
                >
                    <div
                        className="ub-box ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-r-5 ub-p-8 ub-bg-gray-50"
                        style={{ width: 'auto', backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                    >
                        <div className="ub-fs-50 ub-fc-gray-800 ub-fw-700 ub-m-l-0">{value}</div>
                    </div>
                </div>
            } else {
                return (
                    <div
                        ref={(elem) => {
                            this.container = elem
                        }}
                        className="ub-box ub-align-v-t-l ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-b-10 ub-m-t-5"
                        style={{ width: 'auto', backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                    >
                        {content}
                    </div>
                )
            }
        }

        return (
            <div
                ref={(elem) => {
                    this.container = elem
                }}
                className="ub-box ub-align-v-t-l ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-b-10 ub-m-t-5"
                style={{ width: '220px', backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
            >
                <Lazy name={name} opened={this.state.opened}>
                    {content}
                </Lazy>
            </div>
        )
    }
}

Token.propTypes = {
    aliases: PropTypes.string,
    class: PropTypes.string,
    description: PropTypes.string,
    id: PropTypes.string,
    lastUpdated: PropTypes.string,
    lastUpdatedBy: PropTypes.string,
    name: PropTypes.string,
    onApplyColorToBody: PropTypes.func,
    onApplyColorToBorder: PropTypes.func,
    onApplyFamilyToFont: PropTypes.func,
    onApplySizeToFont: PropTypes.func,
    onApplySizeToHeight: PropTypes.func,
    onApplySizeToWidth: PropTypes.func,
    onApplyStyleToFont: PropTypes.func,
    onRenderDoc: PropTypes.func,
    selectedElementsTypes: PropTypes.array,
    sourceValue: PropTypes.string,
    tags: PropTypes.array,
    type: PropTypes.string,
    value: PropTypes.string
}
Token.defaultProps = {
}

module.exports = Token
