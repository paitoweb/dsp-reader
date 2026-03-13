const PropTypes = require('prop-types')
const React = require('react')

const { Box } = require('@fabricio.farias/uibox-xd')

class Info extends React.Component {
    constructor(props) {
        super(props)

        this.state = {}
    }

    render() {
        let content
        if (this.props.message === 'select-artboard') {
            content = (
                <div
                    className="ub-box ub-align-v-t-c ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                >
                    <div className="ub-box ub-align-v-t-c ub-fs-100 ub-fc-gray-400">
                        <div>Please select an</div>
                        <div>Artboard or Tile</div>
                    </div>
                </div>
            )
        } else if (this.props.message === 'no-content') {
            content = (
                <div
                    className="ub-box ub-full-h ub-align-h-c-c ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3 ub-m-b-10 ub-m-t-5"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                >
                    <div className="ub-fc-gray-400">No content to display.</div>
                </div>
            )
        } else if (this.props.message === 'initializing') {
            content = (
                <div className="ub-box ub-full-h ub-align-v-t-c ub-m-b-10">
                    <div className="ub-box ub-full-h ub-align-v-c-c ub-fs-75 ub-fc-gray-500 ub-m-b-8">
                        <div>Initializing</div>
                    </div>
                    <img
                        src="../../images/loading.gif"
                        style={{ height: '10px' }}
                    />
                </div>
            )
        } else if (this.props.message === 'loading-dsp') {
            content = (
                <div className="ub-box ub-full-h ub-align-v-t-c ub-m-b-10">
                    <div
                        className="ub-box ub-align-v-t-c ub-m-b-10 ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3"
                        style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                    >
                        <div className="ub-box ub-full-h ub-align-v-c-c ub-fs-75 ub-fc-gray-500 ub-m-b-8">
                            <div>Loading DSP</div>
                        </div>
                        <img
                            src="../../images/loading.gif"
                            style={{ height: '10px' }}
                        />
                    </div>
                </div>
            )
        } else if (this.props.message === 'loading-asset') {
            content = (
                <div className="ub-box ub-full-h ub-align-v-t-c ub-m-b-10">
                    <div
                        className="ub-box ub-align-v-t-c ub-m-b-10 ub-p-10 ub-bw-1 ub-bc-gray-200 ub-br-3"
                        style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                    >
                        <div className="ub-box ub-full-h ub-align-v-c-c ub-fs-75 ub-fc-gray-500 ub-m-b-8">
                            <div>Loading Asset</div>
                        </div>
                        <img
                            src="../../images/loading.gif"
                            style={{ height: '10px' }}
                        />
                    </div>
                </div>
            )
        }
        return (
            <Box
                width="100%"
                height="auto"
                space="10px"
                direction="v"
                align="c-c"
            >
                {content}
            </Box>
        )
    }
}

Info.propTypes = {
    message: PropTypes.string,
}
Info.defaultProps = {}

module.exports = Info
