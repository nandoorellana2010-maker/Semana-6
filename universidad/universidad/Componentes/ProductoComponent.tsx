import { View, Text, Alert, TextInput, Button, Pressable, Modal } from 'react-native'
import React from 'react'
import { useState } from 'react'
import api from '../service/Api'
import { ProductoModel } from '../Modelos/ProductoModel'
import { useNavigation } from '@react-navigation/native'

export default function ProductoComponent() {
    const navigation = useNavigation<any>()
    const [id, setId] = useState<number>(0)
    const [nombre, setNombre] = useState<string>('')
    const [descripcion, setDescripcion] = useState<string>('')
    const [precio, setPrecio] = useState<number>(0)
    const [estado, setEstado] = useState<'Disponible' | 'No disponible'>('Disponible')
    const [categoria, setCategoria] = useState<string>('')
    const [url_fotografia, setUrl_fotografia] = useState<string>('')
    const [mostrarEstados, setMostrarEstados] = useState(false)
    async function guardarProducto() {
        try {
            const nuevoProducto: ProductoModel = {
                id: 0,
                nombre: nombre,
                descripcion: String(descripcion),
                precio: Number(precio),
                estado: estado,
                categoria: String(categoria),
                url_fotografia: String(url_fotografia)
            }

            await api.post('/producto', nuevoProducto)
            setNombre('')
            setDescripcion('')
            setPrecio(0)
            setEstado('Disponible')
            setCategoria('')
            setUrl_fotografia('')
            Alert.alert('Producto guardado correctamente')
        }
        catch (error) {
            console.error('Error al guardar el producto:', error)
            Alert.alert('Error al guardar el producto')
        }
    }

    return (
        <View>

            <Text>Producto</Text>
            <TextInput placeholder="ID" value={id.toString()} onChangeText={(text) => setId(parseInt(text) || 0)} />
            <TextInput placeholder="Nombre"
                value={nombre}
                onChangeText={setNombre} />
            <TextInput placeholder="Descripcion"
            value={descripcion}
            onChangeText={setDescripcion} />
            <Pressable onPress={() => setMostrarEstados(true)}>
                <Text>Estado: {estado}</Text>
            </Pressable>
            <Modal visible={mostrarEstados} transparent animationType="fade">
                <View>
                    <Text>Seleccione el estado</Text>
                    <Button
                        title="Disponible"
                        onPress={() => {
                            setEstado('Disponible')
                            setMostrarEstados(false)
                        }}
                    />
                    <Button
                        title="No disponible"
                        onPress={() => {
                            setEstado('No disponible')
                            setMostrarEstados(false)
                        }}
                    />
                    <Button title="Cancelar" onPress={() => setMostrarEstados(false)} />
                </View>
            </Modal>
            <TextInput placeholder="Categoria"
            value={categoria}
            onChangeText={setCategoria} />
            <TextInput placeholder="Precio"
            value={precio.toString()}
            onChangeText={(text) => setPrecio(parseFloat(text) || 0)} keyboardType="numeric" />
            <TextInput placeholder="URL de Fotografia"
            value={url_fotografia}
            onChangeText={setUrl_fotografia} />
            <Button title="Guardar" onPress={guardarProducto} />
            <Button title="Ver lista" onPress={() => navigation.navigate('ListaProductos')} />
        </View>
    )
}