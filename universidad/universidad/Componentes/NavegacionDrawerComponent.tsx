import { View, Text } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { NavigationContainer }   from '@react-navigation/native';
import Formulario from './Formulario';
import Asignatura from './Asignatura';

export default function NavegacionDrawerComponent() {
    const drawer = createDrawerNavigator();
  return (
    <NavigationContainer>
        <drawer.Navigator>
            <drawer.Screen name='Estudiantes' component={Formulario}/>
           <drawer.Screen name='Asignaturas' component={Asignatura} />
        </drawer.Navigator>
    </NavigationContainer>
  )
}