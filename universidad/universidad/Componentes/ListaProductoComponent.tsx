import { View, Text, Button, Alert } from 'react-native'
import React from 'react'
import { useCallback, useState } from 'react'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import api from '../service/Api'
import { ProductoModel } from '../Modelos/ProductoModel'

export default function ListaProductoComponent() {
    const navigation = useNavigation<any>()
    const [productos, setProductos] = useState<ProductoModel[]>([])

    async function getProductos() {
        try {
            const response = await api.get('/producto')
            setProductos(Array.isArray(response.data) ? response.data : [])
        } catch (error: any) {
            if (error?.response?.status === 402) {
                setProductos([])
                return
            }
            console.error('Error al consultar productos:', error)
            Alert.alert('Error al consultar productos')
        }
    }

    useFocusEffect(useCallback(() => {
        getProductos()
    }, []))

    return (
        <View>
            <Text>Lista de productos</Text>
            {productos.map((producto) => (
                <View key={producto.id}>
                    <Text>{producto.nombre}</Text>
                    <Text>{producto.descripcion}</Text>
                    <Text>${Number(producto.precio).toFixed(2)}</Text>
                    <Button
                        title="Ver"
                        onPress={() => navigation.navigate('DetalleProducto', { producto })}
                    />
                </View>
            ))}
        </View>
    )
}