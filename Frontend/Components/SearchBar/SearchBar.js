import { View, Text } from 'react-native'
import React from 'react'
import PropTypes from 'prop-types'
import { TextInput } from 'react-native'

const SearchBar = ({ placeholder, onSearch}) =>{
    return (
        <View>
            <TextInput placeholder={placeholder} onChangeText={onSearch} />
        </View>
    )
}

SearchBar.PropTypes = {
    placeholder: PropTypes.string.isRequired,
    onSearch: PropTypes.func.isRequired,
}

export default SearchBar