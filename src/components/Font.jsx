const PropTypes = require('prop-types')
const React = require('react')
// require('./Font.css')

const { Box, Spacer, Button } = require('@fabricio.farias/uibox-xd')

const Lazy = require('./Lazy')

class Font extends React.Component {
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

        let value = ''
        if (this.props.type === 'All' && this.props.value.length > 0) {
            Object.keys(this.props.value).forEach((index) => {
                if (this.props.value[index].value) {
                    if (value !== '') {
                        value += ', '
                    }
                    value += this.props.value[index].value
                }
            })
        } else {
            value = this.props.value
        }
        let classeValue = this.props.aliases
        let classe = 'ALIASES'
        if (this.props.sourceValue) {
            classe = 'SOURCE'
            classeValue = this.props.value
            value = this.props.sourceValue
        }

        let fontKey = ''
        if (this.props.fontKey === 'All') {
            Object.keys(this.props.value).forEach((index) => {
                if (fontKey !== '') {
                    fontKey += ', '
                }
                fontKey += this.props.value[index].key
            })
        } else {
            fontKey = this.props.fontKey
        }

        let tags
        if (this.props.tags && this.props.tags.length > 0) {
            tags = this.props.tags.join(', ')
        }
        // onApplyStyleToFont={this.props.onApplyStyleToFont}
        //                 onApplyFamilyToFont={this.props.onApplyFamilyToFont}
        //                 onApplySizeToFont={this.props.onApplySizeToFont}

        let applyFontDisabled = true
        if (this.props.selectedElementsTypes && this.props.selectedElementsTypes.length > 0) {
            Object.keys(this.props.selectedElementsTypes).forEach((index) => {
                if (
                    this.props.selectedElementsTypes[index] === 'Text'
                ) {
                    applyFontDisabled = false
                }
            })
        }
        let applyFontSize
        let applyFontFamily
        let applyFontStyle
        if (this.props.fontKey === 'size') {
            applyFontSize = <div
                style={{
                    opacity: applyFontDisabled === true ? 0.5 : 1
                }}
            ><Button
                title="Apply on font size"
                disabled={applyFontDisabled}
                quiet={true}
                width="auto"
                onClick={() => {
                    this.props.onApplySizeToFont(this.props.value)
                }}
            >
                    <img src="../../images/Icon-font-size.png" />
                </Button>
            </div>
        } else if (this.props.fontKey === 'family') {
            applyFontFamily = <div
                style={{
                    opacity: applyFontDisabled === true ? 0.5 : 1
                }}
            ><Button
                title="Apply on font family"
                disabled={applyFontDisabled}
                quiet={true}
                width="auto"
                onClick={() => {
                    this.props.onApplyFamilyToFont(this.props.value)
                }}
            >
                    <img src="../../images/Icon-font.png" />
                </Button>
            </div>
        } else if (this.props.fontKey === 'weight') {
            applyFontStyle = <div
                style={{
                    opacity: applyFontDisabled === true ? 0.5 : 1
                }}
            ><Button
                title="Apply on font style"
                disabled={applyFontDisabled}
                quiet={true}
                width="auto"
                onClick={() => {
                    this.props.onApplyStyleToFont(this.props.value)
                }}
            >
                    <img src="../../images/Icon-font.png" />
                </Button>
            </div>
        } else if (this.props.fontKey === 'All') {
            applyFontStyle = <div
                style={{
                    opacity: applyFontDisabled === true ? 0.5 : 1
                }}
            ><Button
                title="Apply all keys on font style"
                disabled={applyFontDisabled}
                quiet={true}
                width="auto"
                onClick={() => {
                    this.props.onApplyAllToFont(this.props.value)
                }}
            >
                    <img src="../../images/Icon-font.png" />
                </Button>
            </div>
        }
        let keyBox = <div className="ub-box ub-align-h-c-c ub-bw-1 ub-bc-gray-300 ub-br-3 ub-m-l-0 ub-fc-gray-600 ub-bg-gray-50 ub-p-3" style={{
            width: 'auto',
            height: 'auto',
            overflow: 'hidden',
            fontSize: '9px'
        }}>
            <div>{this.props.fontKey === 'All' ? `${this.props.fontKey.toUpperCase()} KEYS` : this.props.fontKey.toUpperCase()}</div>
        </div>;

        // if (name && name !== '') {
        //     let nameValue = `${name}`
        //     name = `${nameValue ? nameValue.substr(0, 22) : ''}${nameValue && nameValue.length > 22 ? '...' : ''}`
        // }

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
        let mainContent = <div className="ub-box ub-full-h ub-align-h-c-l ub-m-t-0 ub-m-b-3">
            {/* <div style={{
                minWidth: '40px',
                width: 'auto',
                height: 'auto',
                overflow: 'hidden',
                fontSize: '9px',
                marginRight: '8px'
            }}>
                {keyBox}
            </div> */}
            <div className="ub-fs-50 ub-fc-gray-800 ub-fw-700 ub-m-l-0" style={{ marginTop: '-2px' }}>{value}</div>
        </div>
        if (this.props.compWidth && this.props.compWidth < 200) {
            invisible = null
            mainContent = <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10 ub-m-b-3"
                style={{
                    overflow: 'hidden',
                    // minWidth: '170px'
                }}
            >
                {/* <div className="ub-box ub-full-h ub-align-h-c-l ub-m-0 ub-m-t-0 ub-m-b-0">
                    <div style={{
                        // minWidth: '40px',
                        minWidth: '100%',
                        // width: 'auto',
                        height: 'auto',
                        overflow: 'hidden',
                        fontSize: '9px'
                    }}>
                        {keyBox}
                    </div>
                </div> */}
                <div className="ub-fs-50 ub-fc-gray-800 ub-fw-700 ub-m-t-10 ub-m-l-0">{value}</div>
            </div>
        }

        let content
        if (this.props.compactMode === true && this.state.opened === false) {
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
            if (this.state.opened === false) {
                content = <div className="ub-box ub-full-h ub-align-v-t-l"
                    style={{
                        wordWrap: 'break-word',
                        overflowWrap: 'break-word',
                        wordBreak: 'break-word'
                    }}
                >
                    <div className="ub-box ub-full-h ub-align-h-t-l"
                        style={{
                            wordWrap: 'break-word',
                            overflowWrap: 'break-word',
                            wordBreak: 'break-word'
                        }}
                    >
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
                        <div className="ub-box ub-flex-1 ub-align-v-t-l"
                            style={{
                                wordWrap: 'break-word',
                                overflowWrap: 'break-word',
                                wordBreak: 'break-word'
                            }}>
                            <div className="ub-p-t-0 ub-p-b-0 ub-p-r-10 ub-fc-gray-800 ub-fw-600 ub-fs-75"
                                style={{
                                    wordWrap: 'break-word',
                                    overflowWrap: 'break-word',
                                    wordBreak: 'break-word',
                                    cursor: 'pointer'
                                }}
                                onClick={this.onOpen.bind(this)}>
                                {keyBox}{invisible}
                            </div>
                        </div>
                    </div>
                    {mainContent}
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
                        {copy}
                        {applyFontSize}
                        {applyFontFamily}
                        {applyFontStyle}
                    </Box>
                </div>
            } else {
                content = <div className="ub-box ub-full-h ub-align-v-t-l">
                    <div className="ub-box ub-full-h ub-align-h-t-l"
                        style={{
                            wordWrap: 'break-word',
                            overflowWrap: 'break-word',
                            wordBreak: 'break-word'
                        }}>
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
                        <div className="ub-box ub-flex-1 ub-align-v-t-l"
                            style={{
                                wordWrap: 'break-word',
                                overflowWrap: 'break-word',
                                wordBreak: 'break-word'
                            }}>
                            <div
                                className="ub-p-t-0 ub-p-b-0 ub-p-r-10 ub-fc-gray-800 ub-fw-600 ub-fs-75"
                                style={{
                                    wordWrap: 'break-word',
                                    overflowWrap: 'break-word',
                                    wordBreak: 'break-word',
                                    cursor: 'pointer'
                                }}
                                onClick={this.onOpen.bind(this)}>
                                {keyBox}{invisible}
                            </div>
                        </div>
                    </div>
                    <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-5">
                        <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">VALUE</div>
                        <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{value}</div>
                    </div>
                    <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                        <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">KEY</div>
                        <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{fontKey}</div>
                    </div>
                    {this.props.class ? <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                        <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">CLASS</div>
                        <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{this.props.class}</div>
                    </div> : ''}
                    {classeValue ? <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                        <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">{classe}</div>
                        <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{classeValue}</div>
                    </div> : ''}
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
                        {copy}
                        {applyFontSize}
                        {applyFontFamily}
                        {applyFontStyle}
                    </Box>
                </div>
            }
        }

        return (
            <div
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

Font.propTypes = {
    name: PropTypes.string,
}
Font.defaultProps = {

}

module.exports = Font
