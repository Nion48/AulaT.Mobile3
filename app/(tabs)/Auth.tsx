import LoginN from '@/components/LoginN';
import { StyleSheet, View } from 'react-native';

export default function loginN(){
    return(
        <View style={styles.container}>
            <LoginN></LoginN>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        
    },
    titulo:{
        fontFamily: 'times new roman',
        marginBottom: 20,
        fontSize: 24,
        color: '#000000',
        fontWeight: 'bold',
    },
    input:{
        width: '100%',
        height: 35,
        backgroundColor: '#0000ff',
        padding: 10,
        borderRadius: 10,
        marginBottom: 20,
    },
    botao:{
        width: '100%',
        height: 35,
        backgroundColor: 'green',
        padding: 10,
        borderRadius: 10,
    }
})