import { View, Text, Button, Alert, Image } from 'react-native'
import React from 'react'
import { useRoute, useNavigation } from '@react-navigation/native'
import { ProductoModel } from '../Modelos/ProductoModel'
import api from '../service/Api'

export default function DetalleProductoComponent() {
    const route = useRoute<any>()
    const navigation = useNavigation<any>()
    const producto: ProductoModel | undefined = route.params?.producto
    const urlFotografia = producto?.url_fotografia?.trim()

    if (!producto) {
        return null
    }

    async function eliminarProducto() {
        if (!producto) return

        try {
            await api.delete(`/producto/${producto.id}`)
            Alert.alert('Producto eliminado')
            navigation.goBack()
        } catch (error) {
            console.error('Error al eliminar producto:', error)
            Alert.alert('Error al eliminar producto')
        }
    }

  return (
    <View>
      <Text>Detalle del producto</Text>
      
      {urlFotografia ? (
          <Image
              source={{ uri: urlFotografia }}
              style={{ width: 200, height: 200, resizeMode: 'contain' }}
              onError={() => Alert.alert('No se pudo cargar la imagen')}
          />
      ) : (
          <Text>Sin imagen</Text>
      )}
        <Text>Categoría: {producto.categoria}</Text>
        <Text>Estado: {producto.estado}</Text>
        <Button title="Eliminar" onPress={eliminarProducto} />
    </View>
  )
}