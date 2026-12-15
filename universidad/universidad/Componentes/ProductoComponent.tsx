import { View, Text, Alert, TextInput, Button } from 'react-native'
import React from 'react'
import { useState, useEffect } from 'react'
import api from '../service/Api'
import { ProductoModel } from '../Modelos/ProductoModel'

export default function ProductoComponent() {
    const [id, setId] = useState<number>(0)
    const [nombre, setNombre] = useState<string>('')
    const [descripcion, setDescripcion] = useState<string>('')
    const [precio, setPrecio] = useState<number>(0)
    const [estado, setEstado] = useState<'Disponible' | 'No disponible'>('Disponible')
    const [categoria, setCategoria] = useState<string>('')
    const [url_fotografia, setUrl_fotografia] = useState<string>('')

    const [productos, setProductos] = useState<ProductoModel[]>([]);

    async function getProductos() {

        try {

            console.log('llamando la consulta...')
            const response = await api.get('/producto')
            setProductos(response.data)
        } catch (error) {
          
            Alert.alert('Error al consultar productos')
        }
    }

    async function guardarProducto() {
        try{
            const nuevoProducto: ProductoModel = {
                id: 0,
                nombre: nombre,
                descripcion: String(descripcion),
                precio: Number(precio),
                estado: estado,
                categoria: String(categoria),
                url_fotografia: String(url_fotografia)
            }

            const response = await api.post('/producto', nuevoProducto)
            getProductos()
            Alert.alert('Producto guardado correctamente')
        }
        catch(error){
            Alert.alert('Error al guardar el producto')
        }
    }

    async function eliminarProducto(id: number) {
        try {
            await api.delete(`/producto/${id}`);    
            getProductos();
            Alert.alert('Producto eliminado correctamente');
        }
        catch (error) {
            Alert.alert('Error al eliminar producto');
        }      
    }

    useEffect(() => {
        getProductos();
    }, [])

  return (
    <View>
      <Text>Producto</Text>
      <TextInput placeholder="ID" value={id.toString()} onChangeText={(text) => setId(parseInt(text) || 0)} />
                  <TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} />
                  <TextInput placeholder="Descripcion" value={descripcion} onChangeText={setDescripcion} />
                  <TextInput placeholder="Precio" value={precio.toString()} onChangeText={(text) => setPrecio(parseFloat(text) || 0)} keyboardType="numeric" />
                  <TextInput placeholder="Estado" value={estado} />
                  <TextInput placeholder="Categoria" value={categoria} onChangeText={setCategoria} />
                  <TextInput placeholder="URL de Fotografia" value={url_fotografia} onChangeText={setUrl_fotografia} />
                  <Button title="Guardar" onPress={guardarProducto} />
      
                  {
                      productos.map((producto) => (
                          <View key={producto.id}>
                              <Text>{producto.nombre}</Text>
                              <Text>{producto.descripcion}</Text>
                              <Text>${producto.precio.toFixed(2)}</Text>
                              <Button title="Eliminar" onPress={() => eliminarProducto(producto.id)} />
                          </View>
                      ))
                  }
    </View>
  )
}