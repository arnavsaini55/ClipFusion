import { View, Text } from "react-native";
import { VideoView, useVideoPlayer } from "expo-video";

export default function Showcase() {
  const player = useVideoPlayer(
    require("../Frontend/assets/Base video/A-roll.mp4"),
    (player) => {
      player.loop = false; // autoplay options
    }
  );

  return (
    <View style={{ width: "100%", marginTop: 20 }}>
      <Text style={{ color: "#fff", marginBottom: 10, fontSize: 16 }}>
        Showcase Video:
      </Text>

      <VideoView
        player={player} 
        style={{ width: "100%", height: 300 }}
        fullscreenOptions={{
          enabled: true,
        }}
        contentFit="contain"
        allowsPictureInPicture
      />
    </View>
  );
}
