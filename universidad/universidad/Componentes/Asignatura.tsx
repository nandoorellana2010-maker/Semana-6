import { View, Text, Alert, TextInput, Button } from 'react-native'
import React from 'react'
import { useState, useEffect } from 'react'
import { Asignatura as AsignaturaModel } from '../Modelos/Asignatura'
import api from '../service/Api'

export default function Asignatura() {
    const [idAsignatura, setIdAsignatura] = useState<number>(0)
    const [nombre, setNombre] = useState<string>('')
    const [codigo, setCodigo] = useState<string>('')
    const [idEstudiante, setIdEstudiante] = useState<string>('')

    const [asignaturas, setAsignaturas] = useState<AsignaturaModel[]>([]);

    async function getAsignatura() {

        try {

            console.log('llamando la consulta...')
            const response = await api.get('/asignatura')
            setAsignaturas(response.data)
        } catch (error) {
          
            Alert.alert('Error al consultar asignaturas')
        }
    }

    async function guardarAsignatura() {
        try{
            const nuevaAsignatura: AsignaturaModel = {
                idAsignatura: 0,
                nombre: nombre,
                codigo: Number(codigo),
                idEstudiante: Number(idEstudiante)
            }

            const response = await api.post('/asignatura', nuevaAsignatura)
            getAsignatura()
            Alert.alert('Asignatura guardada correctamente')
        }
        catch(error){
            Alert.alert('Error al guardar asignatura')
        }
    }

    async function eliminarAsignatura(id: number) {
        try {
            await api.delete(`/asignatura/${id}`);    
            getAsignatura();
            Alert.alert('Asignatura eliminada correctamente');
        }
        catch (error) {
            Alert.alert('Error al eliminar asignatura');
        }      
    }

    useEffect(() => {
        getAsignatura();
    }, [])

  return (
    <View>
      <Text>Asignatura</Text>
      <TextInput placeholder="ID" value={idAsignatura.toString()} onChangeText={(text) => setIdAsignatura(parseInt(text) || 0)} />
                  <TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} />
                  <TextInput placeholder="Codigo" value={codigo} onChangeText={setCodigo} keyboardType="numeric" />
                  <TextInput placeholder="Id de estudiante" value={idEstudiante} onChangeText={setIdEstudiante} keyboardType="numeric" />
                  <Button title="Guardar" onPress={guardarAsignatura} />
      
                  {
                      asignaturas.map((asignatura) => (
                          <View key={asignatura.idAsignatura}>
                              <Text>{asignatura.nombre}</Text>
                              <Text>{asignatura.codigo}</Text>
                              <Text>{asignatura.idEstudiante}</Text>
                              <Button title="Eliminar" onPress={() => eliminarAsignatura(asignatura.idAsignatura)} />
                          </View>
                      ))
                  }
    </View>
  )
}