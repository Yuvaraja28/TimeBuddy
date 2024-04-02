import * as React from 'react';
import { romanize } from 'romans';
import AppStyles from './styles.js'
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import Icon from 'react-native-vector-icons/MaterialIcons'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { addEventListener } from "@react-native-community/netinfo";
import AsyncStorage from '@react-native-async-storage/async-storage';
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { RefreshControl, View, Text, ScrollView, TextInput, TouchableOpacity, Linking } from 'react-native';
import { Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold } from "@expo-google-fonts/poppins";
import { Classes } from './pages/classes.js';
import { Profile } from './pages/profile.js';
import { Subjects } from './pages/subjects.js';
import { TimeTable } from './pages/timetable.js';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    priority: 'max'
  }),
});

const AppStacks = createNativeStackNavigator();
const BottomTab = createMaterialBottomTabNavigator();

function TimeTableAppMain({ route }) {
  return (
    <BottomTab.Navigator
      activeColor='#fff'
      inactiveColor='#aaa'
      activeIndicatorStyle={{
        backgroundColor: '#213061',
      }}
      barStyle={{
        height: 75,        
        backgroundColor: '#11182f'
      }}
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'TimeTable') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Classes') {
            iconName = focused ? 'file-tray-full' : 'file-tray-full-outline';
          } else if (route.name === 'Subjects') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }
        return <Ionicons name={iconName} size={22} color={color} />;
      }
    })}>
      <BottomTab.Screen name={Classes.name}>
        {props => <Classes {...props} route={route} Notifications={Notifications} />}
      </BottomTab.Screen>
      <BottomTab.Screen name={TimeTable.name}>
        {props => <TimeTable {...props} route={route} Notifications={Notifications} />}
      </BottomTab.Screen>
      <BottomTab.Screen name={Subjects.name}>
        {props => <Subjects {...props} route={route} Notifications={Notifications} />}
      </BottomTab.Screen>
      <BottomTab.Screen name={Profile.name}>
        {props => <Profile {...props} route={route} Notifications={Notifications} />}
      </BottomTab.Screen>
    </BottomTab.Navigator>
  )
}

function TimeTableAppLanding({ navigation }) {
  const navigator = useNavigation()
  const [groupedDatas, setGroupedDatas] = React.useState([])
  const [studentName, setStudentName] = React.useState('')
  const [selectedClass, setSelectedClass] = React.useState(null)
  const [loginError, setLoginError] = React.useState(false)
  const [loadingLogin, setLoadingLogin] = React.useState(true)
  const [TimeTableDatas, setTimeTableDatas] = React.useState([])
  const [isDataConnected, setIsDataConnected] = React.useState(false)
  const [links, setLinks] = React.useState([])

  React.useEffect(() => {
    const unsubscribe = addEventListener(state => {
      setIsDataConnected(state.isConnected && state.isInternetReachable)
    });
    return () => unsubscribe()
  }, [])

  React.useEffect(() => {
    setGroupedDatas(TimeTableDatas.reduce((acc, obj, index) => {
      const { college, department } = obj;
      if (!acc[`${college.toUpperCase()} - ${department.toUpperCase()}`]) {
        acc[`${college.toUpperCase()} - ${department.toUpperCase()}`] = Object({name: `${college.toUpperCase()} - ${department.toUpperCase()}`, id: index, children: []});
      }
      acc[`${college} - ${department.toUpperCase()}`]['children'].push(Object({name: `${college.toUpperCase()} - ${department.toUpperCase()} - ${romanize(obj.year)} - ${obj.section.toUpperCase()}`, id: obj._id}));
      return acc;
    }, {}))
  }, [TimeTableDatas])

  React.useEffect(() => {
    async function checkLoaded() {
      const studentName = await AsyncStorage.getItem('studentName')
      const classDetails = await AsyncStorage.getItem('classDetails')
      if ((classDetails != '') && (classDetails != null)) return navigator.replace('TimeTableAppMain', { studentName: studentName, classDetails: String(classDetails) });
      try {
        const totalClassesResp = await fetch("https://timetableapp.yuvaraja.workers.dev/classes", { method: 'GET', headers: {'Authorization': 'Bearer TWluZUNvcmVATWluZUNvcmVCb3Q='} })
        const totalClasses = await totalClassesResp.json()
        setTimeTableDatas(totalClasses)
      } catch {
        alert("Network Error\nTurn on Mobile Data to Load all the Datas")
      }
      setLoadingLogin(false)
    }
    checkLoaded();
  }, [isDataConnected]);

  React.useEffect(() => {
    fetch("https://timetableapp.yuvaraja.workers.dev/links", { method: 'GET' })
      .then(data => data.json())
      .then(data => setLinks(Array.isArray(data) ? data : []))
      .catch(() => {})
  }, [isDataConnected]);

  function appLogin() {
    if ((studentName == '') || (selectedClass == null)) {
      return setLoginError(true)
    }
    setLoginError(false)
    AsyncStorage.setItem('notifications', 'true')
    AsyncStorage.setItem('studentName', studentName)
    AsyncStorage.setItem('classDetails', String(selectedClass))
    navigation.replace('TimeTableAppMain', { studentName: studentName, classDetails: String(selectedClass) })
  }

  if (loadingLogin) {
    return (
      <ScrollView
        style={AppStyles.backgroundBodyColor} 
        refreshControl={<RefreshControl refreshing={loadingLogin} />}
      > 
        <View style={AppStyles.mainBody}></View>
      </ScrollView>
    )
  }

  return (
    <View style={AppStyles.backgroundBodyColor}>
      <View style={AppStyles.LandingContainer}>
        <Text style={AppStyles.LandingTitle}>
          Student Login
        </Text>
        <TextInput
          style={AppStyles.LandingTextInput}
          placeholder='Enter your Name'
          placeholderTextColor="#aaa"
          underlineColorAndroid="transparent"
          onChangeText={name => setStudentName(name)}
          value={studentName}
          autoCapitalize="none"
        />
        <SectionedMultiSelect
          items={Object.values(groupedDatas)}
          IconRenderer={Icon}
          uniqueKey="id"
          subKey="children"
          selectText="Select your Class"
          showDropDowns={true}
          animateDropDowns={false}
          styles={AppStyles.LandingSelect}
          single={true}
          expandDropDowns={false}
          readOnlyHeadings={true}
          selectedItems={[selectedClass]}
          onSelectedItemsChange={item => setSelectedClass(item[0])}
        />
        {loginError &&
          <Text style={AppStyles.LandingErrorText}>
            Please fill all the Details
          </Text>
        }
        <TouchableOpacity
          style={AppStyles.LandingButton}
          onPress={() => appLogin()}>
          <Text style={AppStyles.LandingButtonText}>
            Log in
          </Text>
        </TouchableOpacity>
        {(links.length !== 0) &&
          <View style={AppStyles.LandingLinks}>
            {links.map((link, index) =>
              <TouchableOpacity
                key={index}
                onPress={() => Linking.openURL(link.url)} 
              >
                <Ionicons name={link.icon} size={24} color={link.color} />
              </TouchableOpacity>
            )}
          </View>
        }
      </View>
    </View>
  );
}

function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold,
  });

  const [appIsReady, setAppIsReady] = React.useState(false);

  React.useEffect(() => {
    if (fontsLoaded) {
      setAppIsReady(true)
    }
  }, [fontsLoaded]);

  if (!appIsReady) {
    return (
      <ScrollView style={AppStyles.backgroundBodyColor}> 
        <View style={AppStyles.mainBody}></View>
      </ScrollView>
    )
  }

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <AppStacks.Navigator initialRouteName='TimeTableAppLanding' screenOptions={{ animation: 'slide_from_bottom' }}>
        <AppStacks.Screen name="TimeTableAppLanding" component={TimeTableAppLanding} options={AppStyles.TopAppBar} />
        <AppStacks.Screen name="TimeTableAppMain" component={TimeTableAppMain} options={AppStyles.TopAppBar} />
      </AppStacks.Navigator>
    </NavigationContainer>
  );
}

export default App;