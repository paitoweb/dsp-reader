const PropTypes = require('prop-types')
const React = require('react')
require('./Home.css')

const { Box, Divider, Spacer, Collapsible, Textinput } = require('@fabricio.farias/uibox-xd')

const Token = require('../components/Token')
const Page = require('../components/Page')
const Font = require('../components/Font')
const FontHeader = require('../components/FontHeader')
const Info = require('../components/Info')

class Home extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            compactMode: true,
        }

        this.onChangeSearch = (e) => {
            this.props.onApplyTextFilter(e.target.value)
        }
    }

    onCompactMode() {
        this.setState({
            compactMode: !this.state.compactMode
        });
    }

    render() {
        let pages
        if (this.props.docs && this.props.docs.length > 0) {
            pages = this.props.docs.map((item) => {
                return <Page
                    key={item.id}
                    id={item.id}
                    compWidth={this.props.compWidth}
                    name={item.name}
                    description={item.description}
                    lastUpdated={item.last_updated}
                    lastUpdatedBy={item.last_updated_by}
                    tags={item.tags}
                />
            })
            // console.log('+++++++++++ HOME PAGES OK +++++++++++');
        }

        let colors
        if (this.props.colors && this.props.colors.length > 0) {
            colors = this.props.colors.map((item, i) => {
                if (item.type === 'color' | item.type === 'alias') {
                    // let sourceValue = ''
                    let aliases = ''
                    Object.keys(this.props.colors).forEach((index) => {
                        // console.log('+++++++++++ alias test +++++++++++', this.props.colors[index].type);
                        // console.log('+++++++++++ alias test +++++++++++', this.props.colors[index].value);
                        // console.log('+++++++++++ alias test +++++++++++', this.props.colors[index].value, `{${item.name}}`);
                        if (
                            this.props.colors[index].type === 'alias' &&
                            (this.props.colors[index].value === `{${item.name}}`)
                        ) {
                            if (aliases !== '') {
                                aliases += ', '
                            }
                            aliases += `${this.props.colors[index].name}`
                        } else if (
                            this.props.colors[index].type === 'alias' &&
                            (this.props.colors[index].value === `{${item.id}}`)
                        ) {
                            if (aliases !== '') {
                                aliases += ', '
                            }
                            aliases += `${this.props.colors[index].id}`
                        }
                    })
                    // } else if (item.class === 'alias') {
                    //     Object.keys(this.props.colors).forEach((index) => {
                    //         if (
                    //             this.props.colors[index].class === 'token' &&
                    //             `{${this.props.colors[index].id}}` === item.value
                    //         ) {

                    //             sourceValue = this.props.colors[index].value
                    //         }
                    //     })
                    // }
                    // console.log('+++++++++++ ALIASES +++++++++++', aliases);
                    return <Token
                        key={i}
                        selectedElementsTypes={this.props.selectedElementsTypes}
                        id={item.id}
                        compactMode={this.state.compactMode}
                        compWidth={this.props.compWidth}
                        name={item.name}
                        class={item.class}
                        type={item.type}
                        value={item.value}
                        description={item.description}
                        aliases={aliases}
                        sourceValue={item.sourceValue}
                        sourceType={item.sourceType}
                        lastUpdated={item.last_updated}
                        lastUpdatedBy={item.last_updated_by}
                        tags={item.tags}
                        extComAdobeCclib={item['ext-com_adobe-cclib']}
                        onNotify={this.props.onNotify}
                        onApplyColorToBorder={this.props.onApplyColorToBorder}
                        onApplyColorToBody={this.props.onApplyColorToBody}
                    />
                }
            })
            // console.log('+++++++++++ HOME COLORS OK +++++++++++');
        }

        let sizes
        if (this.props.sizes && this.props.sizes.length > 0) {
            sizes = this.props.sizes.map((item, i) => {
                if (item.type === 'size' | item.type === 'alias') {
                    // let sourceValue = ''
                    let aliases = ''
                    Object.keys(this.props.sizes).forEach((index) => {
                        // console.log('+++++++++++ alias test +++++++++++', this.props.sizes[index].type);
                        // console.log('+++++++++++ alias test +++++++++++', this.props.sizes[index].value);
                        // console.log('+++++++++++ alias test +++++++++++', this.props.sizes[index].value, `{${item.name}}`);
                        if (
                            this.props.sizes[index].type === 'alias' &&
                            (this.props.sizes[index].value === `{${item.name}}`)
                        ) {
                            if (aliases !== '') {
                                aliases += ', '
                            }
                            aliases += `${this.props.sizes[index].name}`
                        } else if (
                            this.props.sizes[index].type === 'alias' &&
                            (this.props.sizes[index].value === `{${item.id}}`)
                        ) {
                            if (aliases !== '') {
                                aliases += ', '
                            }
                            aliases += `${this.props.sizes[index].id}`
                        }
                    })
                    return <Token
                        key={i}
                        selectedElementsTypes={this.props.selectedElementsTypes}
                        id={item.id}
                        compactMode={this.state.compactMode}
                        compWidth={this.props.compWidth}
                        name={item.name}
                        class={item.class}
                        type={item.type}
                        value={item.value}
                        description={item.description}
                        aliases={aliases}
                        sourceValue={item.sourceValue}
                        sourceType={item.sourceType}
                        lastUpdated={item.last_updated}
                        lastUpdatedBy={item.last_updated_by}
                        tags={item.tags}
                        extComAdobeCclib={item['ext-com_adobe-cclib']}
                        onNotify={this.props.onNotify}
                        onApplySizeToWidth={this.props.onApplySizeToWidth}
                        onApplySizeToHeight={this.props.onApplySizeToHeight}
                        onApplySizeToFont={this.props.onApplySizeToFont}
                    />
                }
            })
            // console.log('+++++++++++ HOME SIZES OK +++++++++++');
        }

        let custom
        if (this.props.custom && this.props.custom.length > 0) {
            custom = this.props.custom.map((item, i) => {
                if (item.type === 'custom' | item.type === 'alias') {
                    // let sourceValue = ''
                    let aliases = ''
                    Object.keys(this.props.custom).forEach((index) => {
                        // console.log('+++++++++++ alias test +++++++++++', this.props.custom[index].type);
                        // console.log('+++++++++++ alias test +++++++++++', this.props.custom[index].value);
                        // console.log('+++++++++++ alias test +++++++++++', this.props.custom[index].value, `{${item.name}}`);
                        if (
                            this.props.custom[index].type === 'alias' &&
                            (this.props.custom[index].value === `{${item.name}}`)
                        ) {
                            if (aliases !== '') {
                                aliases += ', '
                            }
                            aliases += `${this.props.custom[index].name}`
                        } else if (
                            this.props.custom[index].type === 'alias' &&
                            (this.props.custom[index].value === `{${item.id}}`)
                        ) {
                            if (aliases !== '') {
                                aliases += ', '
                            }
                            aliases += `${this.props.custom[index].id}`
                        }
                    })
                    return <Token
                        key={i}
                        selectedElementsTypes={this.props.selectedElementsTypes}
                        id={item.id}
                        compactMode={this.state.compactMode}
                        compWidth={this.props.compWidth}
                        name={item.name}
                        class={item.class}
                        type={item.type}
                        value={item.value}
                        description={item.description}
                        aliases={aliases}
                        sourceValue={item.sourceValue}
                        sourceType={item.sourceType}
                        lastUpdated={item.last_updated}
                        lastUpdatedBy={item.last_updated_by}
                        tags={item.tags}
                        extComAdobeCclib={item['ext-com_adobe-cclib']}
                        onNotify={this.props.onNotify}
                        onApplyStyleToFont={this.props.onApplyStyleToFont}
                        onApplyFamilyToFont={this.props.onApplyFamilyToFont}
                    />
                } else {
                    return null
                }
            })
        }

        let typography
        if (this.props.fonts && this.props.fonts.length > 0) {
            typography = this.props.fonts.map((fontEntity, ie) => {
                let fonts = fontEntity.tokens.map((fontToken, it) => {
                    return <Font
                        key={it}
                        id={fontToken.id}
                        compactMode={this.state.compactMode}
                        compWidth={this.props.compWidth}
                        name={fontToken.name}
                        fontKey={fontToken.key}
                        type={fontToken.type}
                        value={fontToken.value}
                        sourceValue={fontToken.sourceValue}
                        aliases={fontToken.aliases}
                        extComAdobeCclib={fontEntity['ext-com_adobe-cclib']}
                        selectedElementsTypes={this.props.selectedElementsTypes}
                        onNotify={this.props.onNotify}
                        onApplyStyleToFont={this.props.onApplyStyleToFont}
                        onApplyFamilyToFont={this.props.onApplyFamilyToFont}
                        onApplySizeToFont={this.props.onApplySizeToFont}
                    />
                })

                let all
                if (fontEntity.pack && fontEntity.pack.items && fontEntity.pack.items.length > 0) {
                    all = <Font
                        key={fontEntity.pack.id}
                        id={fontEntity.pack.id}
                        compactMode={this.state.compactMode}
                        compWidth={this.props.compWidth}
                        name="All"
                        fontKey="All"
                        type="All"
                        value={fontEntity.pack.items}
                        extComAdobeCclib={fontEntity['ext-com_adobe-cclib']}
                        selectedElementsTypes={this.props.selectedElementsTypes}
                        onNotify={this.props.onNotify}
                        onApplyAllToFont={this.props.onApplyAllToFont}
                    />
                    // fonts.push(<Font
                    //     key={fontEntity.pack.id}
                    //     id={fontEntity.pack.id}
                    //     compactMode={this.state.compactMode}
                    //     compWidth={this.props.compWidth}
                    //     name="All"
                    //     fontKey="All"
                    //     type="All"
                    //     value={fontEntity.pack.items}
                    //     extComAdobeCclib={fontEntity['ext-com_adobe-cclib']}
                    //     selectedElementsTypes={this.props.selectedElementsTypes}
                    //     onNotify={this.props.onNotify}
                    //     onApplyAllToFont={this.props.onApplyAllToFont}
                    // />)
                }

                if (!fonts || fonts.length === 0) {
                    fonts = <Info message="no-content" />
                }

                let fontName = fontEntity.id
                if (fontEntity.name && fontEntity.name !== '') {
                    fontName = fontEntity.name
                }

                let fontHeader
                if (this.state.compactMode === false && (
                    (fontEntity.description && fontEntity.description !== '') ||
                    (fontEntity.last_updated && fontEntity.last_updated !== '') ||
                    (fontEntity.last_updated_by && fontEntity.last_updated_by !== '') ||
                    (fontEntity.tags && fontEntity.tags.length > 0)
                )) {
                    fontHeader = <FontHeader
                        id={fontEntity.id}
                        name={fontName}
                        compactMode={this.state.compactMode}
                        description={fontEntity.description}
                        lastUpdated={fontEntity.last_updated}
                        lastUpdatedBy={fontEntity.last_updated_by}
                        tags={fontEntity.tags}
                    />
                }

                return <Collapsible
                    opened={false}
                    key={ie}
                    direction="v"
                    width="100%"
                    height="auto"
                    space="5px"
                    title={`${fontName} ${fontEntity && fontEntity.tokens && fontEntity.tokens ? '(' + fontEntity.tokens.length + ')' : ''}`}
                >
                    {fontHeader}
                    <Box
                        width="100%"
                        space="10px"
                        margin="0px 0px 0px 0px"
                        padding="0px 0px 0px 0px"
                        direction="h"
                        align="t-l"
                        wrap={true}
                    >
                        {fonts}
                    </Box>
                    <Box
                        width="100%"
                        space="10px"
                        margin="0px 0px 0px 0px"
                        padding="0px 0px 0px 0px"
                        direction="h"
                        align="t-l"
                        wrap={true}
                    >
                        {all}
                    </Box>
                </Collapsible>
            })
        }
        let components
        if (this.props.components && this.props.components.length > 0) {
            var ccLibLink
            Object.keys(this.props.components).forEach((index) => {
                if (this.props.components[index]['ext-com_adobe-cclib']) {
                    ccLibLink = this.props.components[index]['ext-com_adobe-cclib']
                }
            })
            if (ccLibLink && ccLibLink.source) {
                components = <div className="ub-box ub-full-h ub-align-v-t-l ub-wrap">
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-wrap">To consume components in XD, view and follow the Creative Cloud Library</div>
                    <div className="ub-box ub-m-t-10">
                        <a
                            href={ccLibLink.source}
                            style={{
                                backgroundColor: '#4894F5',
                                color: 'white',
                                fontWeight: 600,
                                fontSize: '11px',
                                textDecoration: 'none',
                                padding: '5px 12px',
                                height: '24px',
                                textAlign: 'center',
                                borderTopLeftRadius: '12px',
                                borderTopRightRadius: '12px',
                                borderBottomLeftRadius: '12px',
                                borderBottomRightRadius: '12px',
                            }}>
                            View Library
                        </a>
                    </div>
                </div>
            } else {
                components = <div className="ub-box ub-full-h ub-align-v-t-l ub-wrap">
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-wrap">This DSP doesn’t contain components created in XD and available in a Creative Cloud Library.</div>
                </div>
            }
        }


        if (!pages) {
            pages = <Info message="no-content" />
        }
        if (!colors) {
            colors = <Info message="no-content" />
        }
        if (!sizes) {
            sizes = <Info message="no-content" />
        }
        if (!custom) {
            custom = <Info message="no-content" />
        }
        if (!typography) {
            typography = <Info message="no-content" />
        }
        if (!components) {
            components = <Info message="no-content" />
        }

        let dspLastUpdated
        if (this.props.dspLastUpdated) {
            let nDate = new Date(this.props.dspLastUpdated)
            dspLastUpdated = `${nDate.toUTCString()}`
        }

        let docTitle
        if (!this.state.compactMode) {
            docTitle = <h6>DOCUMENTATION</h6>
        }
        let tokenTitle
        // if (!this.state.compactMode) {
        tokenTitle = <h6 className="ub-m-t-15">DESIGN TOKENS</h6>
        // }
        let fontTitle
        // if (!this.state.compactMode) {
        fontTitle = <h6 className="ub-m-t-15">TYPOGRAPHY</h6>
        // }
        let compTitle
        // if (!this.state.compactMode) {
        compTitle = <h6 className="ub-m-t-15">COMPONENTS</h6>
        // }

        let docSpace
        if (this.state.compactMode === false) {
            docSpace = <div className="ub-box ub-full-h ub-align-v-t-l">
                <Spacer direction="v" size="20px" />
                {docTitle}
                <Box
                    direction="v"
                    width="100%"
                    flex="1"
                    space="10px"
                    padding="0px 0px 0px 0px"
                    align="t-l"
                    wrap={true}
                >
                    <Collapsible
                        opened={true}
                        direction="v"
                        width="100%"
                        height="auto"
                        space="5px"
                        title={`Pages ${this.props.docs ? '(' + this.props.docs.length + ')' : ''}`}
                    >
                        <Box
                            width="100%"
                            space="10px"
                            padding="0px 0px 0px 0px"
                            direction="h"
                            align="t-l"
                            wrap={true}
                        >
                            {pages}
                        </Box>
                    </Collapsible>
                </Box>
                <Spacer direction="v" size="10px" />
                <Divider />
            </div>
        }

        return (
            <div className="ub-box ub-full-size ub-v-box ub-wrap home-container">
                <div className="ub-box ub-full-h ub-align-h-c-l ub-m-t-0">
                    <div
                        className="ub-box ub-flex-1 ub-align-h-c-l"
                        style={{ cursor: 'pointer' }}
                        onClick={this.props.onBack}
                    >
                        <img src="../../images/icon-back.png"></img>
                        <div className="ub-m-l-8 ub-fc-gray-600 ub-fs-75 ub-fw-600">BACK</div>
                    </div>
                    <Spacer flex="1" />
                    <button
                        uxp-variant="action"
                        uxp-selected={this.state.compactMode === true ? 'true' : 'false'}
                        title="Compact mode"
                        onClick={this.onCompactMode.bind(this)}
                    >
                        <img src="../../images/icon-compact.png" />
                    </button>
                    <Spacer size="8px" />
                    <div
                        className="ub-box ub-align-h-c-r"
                        style={{ cursor: 'pointer' }}
                        onClick={this.props.onReload}
                    >
                        <img title="Reload DSP" src="../../images/Icon-reload.png"></img>
                    </div>
                </div>
                <div
                    className="ub-box ub-full-h ub-align-v-t-l ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-b-0 ub-m-t-20"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                >
                    <Collapsible
                        opened={false}
                        direction="v"
                        width="100%"
                        height="auto"
                        space="5px"
                        title={this.props.dspSettingsName}
                    >
                        <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                            <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">PACKAGE VERSION</div>
                            <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{this.props.dspSettingsPackageVersion}</div>
                        </div>
                        <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                            <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">BUILD STATUS LABEL</div>
                            <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{this.props.dspSettingsBuildStatusLabel}</div>
                        </div>
                        <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                            <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">LAST UPDATE</div>
                            <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3" style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>{this.props.dspLastUpdatedBy}</div>
                            <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-25 ub-fc-gray-600 ub-m-t-3" style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>{dspLastUpdated}</div>
                        </div>
                        <Spacer direction="v" size="15px" />
                    </Collapsible>
                    <div
                        className="ub-box ub-full-h ub-align-v-t-l ub-m-t-0"
                        style={{
                            // marginTop: '-15px',
                        }}
                    >
                        <Textinput
                            width="100%"
                            placeholder="Search..."
                            onChange={this.onChangeSearch}
                        />
                    </div>
                </div>
                <Box
                    direction="v"
                    width="100%"
                    // height="521px"
                    flex="1"
                    space="10px"
                    padding="0px 0px 0px 0px"
                    align="t-l"
                    wrap={true}
                >
                    <div className="ub-flex-1 ub-full-h-size ub-align-v-t-l ub-p-t-10 ub-fs-75 home-content">
                        {docSpace}
                        {/* <Spacer direction="v" size="20px" /> */}
                        {tokenTitle}
                        {/* <Spacer direction="v" size="10px" /> */}
                        <Box
                            direction="v"
                            width="100%"
                            flex="1"
                            space="10px"
                            padding="0px 0px 0px 0px"
                            align="t-l"
                            wrap={true}
                        >
                            <Collapsible
                                opened={true}
                                direction="v"
                                width="100%"
                                height="auto"
                                space="5px"
                                title={`Colors ${this.props.colors ? '(' + this.props.colors.length + ')' : ''}`}
                            >
                                <Box
                                    width="100%"
                                    space="10px"
                                    padding="0px 0px 0px 0px"
                                    direction="h"
                                    align="t-l"
                                    wrap={true}
                                >
                                    {colors}
                                </Box>
                            </Collapsible>
                            <Collapsible
                                opened={false}
                                direction="v"
                                width="100%"
                                height="auto"
                                space="5px"
                                title={`Sizes ${this.props.sizes ? '(' + this.props.sizes.length + ')' : ''}`}
                            >
                                <Box
                                    width="100%"
                                    space="10px"
                                    padding="0px 0px 0px 0px"
                                    direction="h"
                                    align="t-l"
                                    wrap={true}
                                >
                                    {sizes}
                                </Box>
                            </Collapsible>
                            <Collapsible
                                opened={false}
                                direction="v"
                                width="100%"
                                height="auto"
                                space="5px"
                                title={`Custom ${this.props.custom ? '(' + this.props.custom.length + ')' : ''}`}
                            >
                                <Box
                                    width="100%"
                                    space="10px"
                                    padding="0px 0px 0px 0px"
                                    direction="h"
                                    align="t-l"
                                    wrap={true}
                                >
                                    {custom}
                                </Box>
                            </Collapsible>
                        </Box>
                        <Spacer direction="v" size="10px" />
                        <Divider />
                        <Spacer direction="v" size="0px" />
                        {fontTitle}
                        <Spacer direction="v" size="10px" />
                        <Box
                            direction="v"
                            width="100%"
                            flex="1"
                            space="10px"
                            padding="0px 0px 0px 0px"
                            align="t-l"
                            wrap={true}
                        >
                            {typography}
                        </Box>
                        <Spacer direction="v" size="10px" />
                        <Divider />
                        <Spacer direction="v" size="0px" />
                        {compTitle}
                        <Spacer direction="v" size="10px" />
                        <Box
                            width="100%"
                            space="10px"
                            padding="0px 0px 0px 0px"
                            direction="v"
                            align="t-l"
                            wrap={true}
                        >
                            {components}
                        </Box>
                    </div>
                </Box>
            </div>
        )
    }
}

Home.propTypes = {}

module.exports = Home
