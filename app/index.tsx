import Colors from "@/services/Colors";
import { useNavigation } from "@react-navigation/core";
import { useEffect } from "react";
import { Text, View, Image, StyleSheet } from "react-native";

export default function Index() {

  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);


  return (
    <View
      style={styles.container}
      >
        <Image source={require("../assets/images/welcome.jpg")} 
        style={{width: "100%", height: 270, marginTop: 80, marginBottom: 20}}
         />
      
      <Text style={styles.heading}>HabeshaBites</Text>
      <Text style={styles.heading}>Taste Delivered.</Text>

      <View style={{
        padding: 20,
        backgroundColor: Colors.ORANGE,
        borderRadius: 10,
        margin: 20,
      }}>
        <Text style={{
          fontFamily: "appFont",
          fontSize: 20,
          textAlign: "center",
        }}>
          Discover thousands of recipes, cooking tips, and meal ideas to inspire your culinary journey. 
        </Text>


        <View style={ [styles.button,{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
        }
        ]}>
          <Image source={require("../assets/images/google.png")} 
          style={{width: 20, height: 20, marginRight: 10}}
           />
          <Text style={{
            fontFamily: "appFont", 
            fontSize: 20,
            textAlign: "center",
          }}>Sign In With Google</Text>
        </View>

        <View style={[ styles.button, {backgroundColor: Colors.PRIMARY, borderColor: Colors.PRIMARY}]}>
          <Text style={{
            fontFamily: "appFont", 
            fontSize: 20,
            textAlign: "center",
            color: Colors.ORANGE,
          }}>Skip</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.PRIMARY,
    height: "100%",
  },
  heading: {
    fontFamily: "appFontBold",
    fontSize: 30,
    color: Colors.ORANGE,
    textAlign: "center",
  },
  button: {
    borderWidth: 1,
    borderRadius: 90,
    padding: 10,
    marginTop: 15,
  },
}); 