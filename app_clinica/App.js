import React, {useState } from "react";
import {View, Text, StyleSheet} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Splash from './src/screen/Splash/Splash';
import MenuScreen from './src/screens/MenuScreen';

const Stack = createStackNavigator();

function App(){
  const [medicos, setMedicos] = useState([
    {'id':1, 'nome':'João da Silva', 'especialidade': "Cardiologista", 'crm':"12345/SP",
      "email":"joao@gmail.com", "telefone": "(99)99215 1234",
      'endereco': "Rua a, 30"
    },
    {'id':2, 'nome':'Maria Santos', 'especialidade': "Dermatologista", 'crm':"54321/SP",
      "email":"maria@gmail.com", "telefone": "(99)99215 5678",
      'endereco': "Rua b, 40"
    },
    {'id':3, 'nome':'Pedro Oliveira', 'especialidade': "Ortopedista", 'crm':"67890/SP",
      "email":"pedro@gmail.com", "telefone": "(99)99215 9012",
      'endereco': "Rua c, 50"
    }
  ]);
  const [pacientes, setPacientes] = useState([]);
  const [consultas, setConsultas] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Splash'>
        <Stack.Screen name="Splash" component={Splash} options={{headerShown:false}}/>
        <Stack.Screen name="Menu" component={MenuScreen} options={{title:'MEDICOS'}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;