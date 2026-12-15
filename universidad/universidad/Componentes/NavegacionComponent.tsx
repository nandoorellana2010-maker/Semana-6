import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import ProductoComponent from './ProductoComponent'

export default function NavegacionComponent() {
    const tab = createBottomTabNavigator();
    
  return (
    <NavigationContainer>
        <tab.Navigator>
            <tab.Screen name='Home' component={ProductoComponent}></tab.Screen>
        </tab.Navigator>
    </NavigationContainer>
  )
}