import React, {useEffect} from "react";
import {View, Text, Image, StyleSheet} from 'react-native';

const Logo = require('../../../assets/logo.png');

const Splash = ({navigation}) => {
    useEffect(() => {
        setTimeout(() => {
            navigation.replace('Menu');
        }, 3000);
    }, []);

    return (
        <View style={styles.container}>
            <Image source={Logo} style={styles.logo} />
            <Text style={styles.text}>Carregando...</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffffff',
    },
    logo: {
        width: 200,
        height: 200,
        resizeMode: 'contain',
    },
    text: {
        marginTop: 20,
        fontSize: 16,
        color: '#333',
    }
});

export default Splash;