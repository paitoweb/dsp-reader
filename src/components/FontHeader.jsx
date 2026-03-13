const PropTypes = require('prop-types')
const React = require('react')
require('./code.css')

const { Box, Divider, Button } = require('@fabricio.farias/uibox-xd')
const _utils = require('../util/utils')

class FontHeader extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            loading: false,
            description: null,
        }
    }

    async componentDidMount() {

        if (this.props.description && this.props.description !== '') {

            this.setState({
                loading: true,
            }, async () => {
                await _utils.awaiter(500)
                let description
                description = <div className="code" dangerouslySetInnerHTML={{ __html: _utils.toMarkdown(this.props.description) }} />
                this.setState({
                    description,
                    loading: false,
                });
            });

        } else {

            this.setState({
                description: null,
                loading: false,
            });

        }

    }

    render() {

        if (this.state.loading === true) {
            return <div
                className="ub-box ub-full-h ub-align-v-t-l ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-b-30 ub-m-t-0"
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

        let tags
        if (this.props.tags && this.props.tags.length > 0) {
            tags = this.props.tags.join(', ')
        }

        let description
        if (this.props.description && this.props.description !== '') {
            description = <div className="code" dangerouslySetInnerHTML={{ __html: _utils.toMarkdown(this.props.description) }} />
        }

        return (
            <div
                className="ub-box ub-full-h ub-align-v-t-l ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-b-30 ub-m-t-0"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
            >
                <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-3">
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-800 ub-m-t-3">{this.state.description}</div>
                </div>
                <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                    <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">TAGS</div>
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">{tags}</div>
                </div>
                <div className="ub-box ub-full-h ub-align-v-t-l ub-m-t-10">
                    <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500">LAST UPDATE</div>
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3" style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>{this.props.lastUpdatedBy} - {this.props.lastUpdated}</div>
                </div>
            </div>
        )
    }
}

FontHeader.propTypes = {
    description: PropTypes.string,
    id: PropTypes.string,
    lastUpdated: PropTypes.string,
    lastUpdatedBy: PropTypes.string,
    name: PropTypes.string,
    tags: PropTypes.array
}
FontHeader.defaultProps = {
    name: 'FontHeader Name'
}

module.exports = FontHeader
