const PropTypes = require('prop-types')
const React = require('react')

// require('@bit/paitoweb.uibox.uibox-xd/dist/uibox.css')

class Example extends React.Component {
    constructor(props) {
        super(props)

        this.state = {}
    }

    render() {
        return <div className="ub-fc-blue-400">Example</div>
    }
}

Example.propTypes = {}
Example.defaultProps = {}

module.exports = Example
