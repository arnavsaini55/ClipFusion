import { View, Text } from 'react-native'
import React from 'react'
import PropTypes from 'prop-types'
import { TouchableOpacity } from 'react-native'


const Button = ({ title, colors,}) =>{
    return (
        <View>
           
            <TouchableOpacity  style={{ backgroundColor: colors, padding: 10, borderRadius: 5 }}>
                <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>{title}</Text>
            </TouchableOpacity>
        </View>
    )
}

Button.prototype = {
    title: PropTypes.string.isRequired,
}



export default Button