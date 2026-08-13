import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';

export default function Header({ nomeUsuario = "João"}) {
    return (
        <View style={styles.headerContainer}>
            <View>
                <Text style={styles.greeting}>
                    Olá,{nomeUsuario}!
                </Text>
                <Text style={styles.subGreenting}>
                    Acompanhe e economize nas suas compras
                </Text>
            </View>

            <View style={styles.iconGroup}>
                <TouchableOpacity style={styles.iconButtom}>
                    <Feather name="bell" size={22} color="#333" />
                    <View style={styles.notificationBadge} />
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.avatarButtom}>
                        <Ionicons name="person-circle-outline" size={32} color="#2E7D32" />
                        </TouchableOpacity>
                        </View>
                    </View>          
    );
}

const styles = StyleSheet.create({
    headerContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 15,
        paddingBottom: 10,
        backgroundColor: '#f8f9fa',
    },

    greeting: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },

    subGreeging: {
        fontSize: 13,
        color: '#757575',
        marginTop: 2,
    },

    iconGroup: {
        flexDirection: 'row',
        aliignItems: 'center',
        gap: 12,
    },

    iconButtom: {
        backgroundColor: '#EAEAEA',
        padding: 8,
        borderRadius: 20,
        position: 'relative',
    },

    notificationBadge: {
        position: 'absolute',
        top: 6,
        right: 6,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#2E7D32',
    },

    avatarButtom: {
        marginLeft: 4,
    },
});