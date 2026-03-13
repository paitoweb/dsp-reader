const PropTypes = require('prop-types')
const React = require('react')
require('./code.css')

const { Box, Spacer, Button } = require('@fabricio.farias/uibox-xd')

const _utils = require('../util/utils')

// const showdown = require('showdown')
// const converter = new showdown.Converter()

class Page extends React.Component {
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

        let content
        if (this.state.opened === false) {
            content = <div className="ub-box ub-full-h ub-align-v-t-l">
                <div className="ub-box ub-full-h ub-align-h-t-l">
                    <div
                        className="ub-box ub-align-h-c-c ub-m-t-2 ub-m-r-5"
                        style={{ width: '12px', height: '12px', cursor: 'pointer' }}
                        onClick={this.onOpen.bind(this)}
                    >
                        <img
                            className=""
                            src="../../images/icon-closed.png"
                            style={{ opacity: 0.6, cursor: 'pointer' }}
                        />
                    </div>
                    <div
                        className="ub-box ub-flex-1 ub-align-v-t-l"
                        style={{ cursor: 'pointer' }}
                        onClick={this.onOpen.bind(this)}
                    >
                        <div className="ub-p-t-0 ub-p-b-0 ub-p-r-10 ub-fc-gray-800 ub-fw-600 ub-fs-75">
                            {name}
                        </div>
                    </div>
                </div>
                <Spacer direction="v" size="10px" />
                <Box
                    width="100%"
                    space="0px"
                    padding="0px 0px 0px 0px"
                    direction="h"
                    align="c-r"
                    wrap={true}
                >
                </Box>
            </div>
        } else {
            content = <div className="ub-box ub-full-h ub-align-v-t-l">
                <div className="ub-box ub-full-h ub-align-h-t-l">
                    <div
                        className="ub-box ub-align-h-c-c ub-m-t-2 ub-m-r-5"
                        style={{ width: '12px', height: '12px', cursor: 'pointer' }}
                        onClick={this.onOpen.bind(this)}
                    >
                        <img
                            className=""
                            src="../../images/icon-opened.png"
                            style={{ opacity: 0.6, cursor: 'pointer' }}
                            onClick={this.onOpen.bind(this)}
                        />
                    </div>
                    <div
                        className="ub-box ub-flex-1 ub-align-v-t-l"
                        style={{ cursor: 'pointer' }}
                        onClick={this.onOpen.bind(this)}
                    >
                        <div className="ub-p-t-0 ub-p-b-0 ub-p-r-10 ub-fc-gray-800 ub-fw-600 ub-fs-75">
                            {name}
                        </div>
                    </div>
                </div>
                <Spacer direction="v" size="10px" />
                <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-3">
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{this.state.description}</div>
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
                </Box>
            </div>
        }

        return (
            <div
                className="ub-box ub-full-h ub-align-v-t-l ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-b-10 ub-m-t-5"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
            >
                {content}
            </div>
        )
    }
}

Page.propTypes = {
    description: PropTypes.string,
    id: PropTypes.string,
    lastUpdated: PropTypes.string,
    lastUpdatedBy: PropTypes.string,
    name: PropTypes.string,
    onRenderDoc: PropTypes.func,
    tags: PropTypes.array
}
Page.defaultProps = {
}

module.exports = Page
