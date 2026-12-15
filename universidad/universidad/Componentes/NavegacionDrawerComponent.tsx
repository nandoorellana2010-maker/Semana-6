import { View, Text } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { NavigationContainer }   from '@react-navigation/native';
import productoComponent from './ProductoComponent';
import ListaProductoComponent from './ListaProductoComponent';
import DetalleProductoComponent from './DetalleProductoComponent';

export default function NavegacionDrawerComponent() {
    const drawer = createDrawerNavigator();
  return (
    <NavigationContainer>
        <drawer.Navigator>
            <drawer.Screen name='Productos' component={productoComponent}/>
            <drawer.Screen name='ListaProductos' component={ListaProductoComponent}/>
            <drawer.Screen name='DetalleProducto' component={DetalleProductoComponent}/>
        </drawer.Navigator>
    </NavigationContainer>
  )
}