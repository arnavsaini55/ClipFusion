import { View, Text } from "react-native";
import React from "react";
import PropTypes from "prop-types";

const Headers = ({ titles, colors, type }) => {
  return (
    <View>
      <Text style={{ color: colors, fontSize: type === "primary" ? 28 : 20 }}>
        {titles}
      </Text>
    </View>
  );
};

Headers.propTypes = {
  titles: PropTypes.string.isRequired,
  colors: PropTypes.string,
  type: PropTypes.string,
};

export default Headers;
