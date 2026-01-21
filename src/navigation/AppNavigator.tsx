import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { QuestionScreen } from '../screens/QuestionScreen';
import { ConfidenceScreen } from '../screens/ConfidenceScreen';
import { ResultsScreen } from '../screens/ResultsScreen';
import { SkillMapScreen } from '../screens/SkillMapScreen';
import { colors } from '../theme';

export type RootStackParamList = {
  Home: undefined;
  Question: { questionIndex?: number } | undefined;
  Confidence: { questionIndex: number; totalQuestions: number };
  Results: undefined;
  SkillMap: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Question" component={QuestionScreen} />
        <Stack.Screen name="Confidence" component={ConfidenceScreen} />
        <Stack.Screen name="Results" component={ResultsScreen} />
        <Stack.Screen name="SkillMap" component={SkillMapScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
