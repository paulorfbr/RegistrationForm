import React from "react";
import { Text } from "react-native";
import style from './style';
import PropTypes from 'prop-types';

const MyText = ({name}) => {
    const handleTextPress = () => {
        alert('You just pressed the text component');
    }

    return <Text style={style.text} onPress={() => handleTextPress() }>Hello, {name}</Text>;
}

PropTypes.MyText = {
    name: PropTypes.string.isRequired
}

export default MyText;