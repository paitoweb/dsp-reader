const PropTypes = require('prop-types')
const React = require('react')

const { Box, Divider } = require('@fabricio.farias/uibox-xd')

class DialogInform extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    componentDidMount() { }

    render() {
        let color = 'ub-fc-gray-700'
        if (this.props.type === 'warning') {
            color = 'ub-fc-orange-400'
        } else if (this.props.type === 'error') {
            color = 'ub-fc-red-400'
        } else if (this.props.type === 'success') {
            color = 'ub-fc-green-400'
        } else if (this.props.type === 'info') {
            color = 'ub-fc-blue-400'
        }

        return (
            <div
                className="ub-box ub-v-box dialog-container"
                style={{ width: '400px' }}
            >
                <Box
                    width="100%"
                    height="26px"
                    space="10px"
                    direction="h"
                    align="c-l"
                >
                    <img
                        style={{
                            width: 'auto',
                        }}
                        src="../../images/icon@2x.png"
                    />
                    <div
                        className={`ub-flex-1 ub-box ub-full-v-size ub-align-v-c-l ub-p-t-1 ub-fs-300 ub-fw-500 ${color}`}
                    >
                        {this.props.title}
                    </div>
                </Box>
                <Divider margin="12px 0px 12px 0px" />
                <Box
                    width="100%"
                    flex="1"
                    space="10px"
                    direction="v"
                    align="t-l"
                >
                    <div className="ub-full-h-size ub-fc-gray-600">
                        {this.props.content}
                    </div>
                </Box>
                <Box
                    width="100%"
                    height="30px"
                    space="10px"
                    direction="h"
                    align="c-r"
                    margin="12px 0px 0px 0px"
                >
                    <button
                        uxp-variant="primary"
                        onClick={this.props.onOkClick}
                    >
                        Ok
                    </button>
                </Box>
            </div>
        )
    }
}

DialogInform.propTypes = {
    content: PropTypes.any,
    onOkClick: PropTypes.func,
    title: PropTypes.any,
    type: PropTypes.string,
}

module.exports = DialogInform
