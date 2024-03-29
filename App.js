import * as React from 'react';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { romanize } from 'romans';
import AppStyles from './styles.js'
import * as Notifications from 'expo-notifications';
import { RefreshControl, View, Text, Platform, ScrollView, TextInput, TouchableOpacity, Switch, Linking, Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons'
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold } from "@expo-google-fonts/poppins";
import { createStackNavigator } from '@react-navigation/stack';
import { parseTimeTable } from './utils/timetable.js'
import { TimeTableBlock } from './components/timetable.js'
import { scheduleWeekTimeTableNotification } from './utils/notifications.js'
import SectionedMultiSelect from 'react-native-sectioned-multi-select';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    priority: 'max'
  }),
});

async function loadTimeTableData(studentName, classDetails) {
  try {
    const classDataResp = await fetch("https://timetableapp.yuvaraja.workers.dev/timetable", { method: 'POST', body: JSON.stringify({studentName: studentName, classDetails: classDetails, device: Platform.constants}), headers: {'Authorization': 'Bearer TWluZUNvcmVATWluZUNvcmVCb3Q='} })
    const classData = await classDataResp.json()
    AsyncStorage.setItem('timetable', JSON.stringify(classData))
    await Notifications.cancelAllScheduledNotificationsAsync()
    await Notifications.requestPermissionsAsync()
    if (Boolean(await AsyncStorage.getItem('notifications'))) {
      scheduleWeekTimeTableNotification(Notifications, classData)
    }
    return classData;
  } catch { return null }
}

function Classes({ navigation, route }) {
  const [refreshing, setRefreshing] = React.useState(true);
  const [TimeTableData, setTimeTableData] = React.useState({})
  const dayOfWeek = {1: 'monday', 2: 'tuesday', 3: 'wednesday', 4: 'thursday', 5: 'friday', 6: 'saturday', 0: 'monday'}
  const timeTable = TimeTableData[dayOfWeek[new Date().getDay()]]
  const currentTimeTable = parseTimeTable(timeTable)

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    const timetableData = await loadTimeTableData(route.params.studentName, route.params.classDetails)
    if (timetableData != null) setTimeTableData(timetableData);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);
  
  React.useEffect(() => {
    async function fetchDatas() {  
      const timeTableData = await AsyncStorage.getItem('timetable')
      if (timeTableData != null) {
        setTimeTableData(JSON.parse(timeTableData))
        return setTimeout(() => setRefreshing(false), 1000);
      }
      const timetableData = await loadTimeTableData(route.params.studentName, route.params.classDetails)
      if (timetableData != null) setTimeTableData(timetableData);
      setRefreshing(false);
    }
    fetchDatas()
  }, [])

  return (
    <ScrollView style={AppStyles.backgroundBodyColor}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={AppStyles.mainBody}>
        {((currentTimeTable.length === 0) && (!refreshing)) ? 
          <View style={AppStyles.noClassesContainer}>
            <Ionicons name={'calendar'} size={44} color={'#fff'} />
            <Text style={AppStyles.noClasses}>
              There's no Classes Scheduled Today, Check the TimeTable to View Upcoming Schedules
            </Text>
          </View>
        :
          <>
            {(currentTimeTable.filter((data) => (data.start < new Date()) && (new Date() < data.end)).length > 0) &&
              <View>
                <Text style={AppStyles.homeContentTitle}>
                  Ongoing Class
                </Text>
                <TimeTableBlock backgroundColor={['#1d3259', '#11203a']} data={currentTimeTable.filter((data) => (data.start < new Date()) && (new Date() < data.end))[0]} subjects={TimeTableData.subjects} />
              </View>
            }
            {(currentTimeTable.filter((data) => (new Date() < data.start)).length > 0) &&
              <View>
                <Text style={AppStyles.homeContentTitle}>
                  Upcoming Classes
                </Text>
                {currentTimeTable.filter((data) => (new Date() < data.start)).map((data, index) => 
                  <TimeTableBlock opacity={0.9} data={data} subjects={TimeTableData.subjects} key={index} />
                )}
              </View>
            }
            {(currentTimeTable.filter((data) => (new Date() > data.end)).length > 0) &&
              <View>
                <Text style={AppStyles.homeContentTitle}>
                  Previous Classes
                </Text>
                {currentTimeTable.filter((data) => (new Date() > data.end)).sort((a, b) => (a.start > b.start) ? -1 : 1).map((data, index) => 
                  <TimeTableBlock opacity={0.7} data={data} subjects={TimeTableData.subjects} key={index} />
                )}
              </View>
            }
          </>
        }
      </View>
    </ScrollView>
  );
}

function TimeTableScreen({ navigation, route, rootRoute }) {
  const [refreshing, setRefreshing] = React.useState(true);
  const [TimeTableData, setTimeTableData] = React.useState({})
  const currentTimeTable = parseTimeTable(TimeTableData[route.name])

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    const timetableData = await loadTimeTableData(rootRoute.params.studentName, rootRoute.params.classDetails)
    if (timetableData != null) setTimeTableData(timetableData);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
    navigation.navigate({1: 'monday', 2: 'tuesday', 3: 'wednesday', 4: 'thursday', 5: 'friday', 6: 'saturday', 0: 'monday'}[new Date().getDay()])
  }, []);
  
  React.useEffect(() => {
    async function fetchDatas() {  
      const timeTableData = await AsyncStorage.getItem('timetable')
      if (timeTableData != null) {
        setTimeTableData(JSON.parse(timeTableData))
        return setTimeout(() => setRefreshing(false), 1000);
      }
      const timetableData = await loadTimeTableData(route.params.studentName, route.params.classDetails)
      if (timetableData != null) setTimeTableData(timetableData);
      setRefreshing(false);
    }
    fetchDatas()
  }, [])

  return (
    <ScrollView style={AppStyles.backgroundBodyColor}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={AppStyles.mainBody}>
        {currentTimeTable.map((data, index) => 
          <TimeTableBlock backgroundColor={['#1d3259', '#11203a']} data={data} subjects={TimeTableData.subjects} key={index} />
        )}
      </View>
    </ScrollView>
  );
}

function TimeTable({ navigation, route }) {
  return (
    <Tab.Navigator initialRouteName={{1: 'monday', 2: 'tuesday', 3: 'wednesday', 4: 'thursday', 5: 'friday', 6: 'saturday', 0: 'monday'}[new Date().getDay()]}>
      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(days =>
        <Tab.Screen key={days} name={days.toLowerCase()} options={{...AppStyles.DateTabBar, swipeEnabled: false, tabBarLabel: days.slice(0, 3) }}>
          {props => <TimeTableScreen {...props} rootRoute={route} />}
        </Tab.Screen>
      )}
    </Tab.Navigator>
  );
}

function AppProfile({ navigation }) {
  const [studentName, setStudentName] = React.useState('')
  const [timetableData, setTimetableData] = React.useState({})
  const [notifications, setNotifications] = React.useState(true)
  const [developers, setDevelopers] = React.useState([])
  const headers = [
    {name: 'Name', value: studentName.slice(0, 1).toUpperCase() + studentName.slice(1).toLowerCase()},
    {name: 'Year', value: romanize(Number.isInteger(timetableData?.year) ? timetableData.year : 1)},
    {name: 'Section', value: timetableData?.section?.toUpperCase()},
    {name: 'Department', value: timetableData?.department?.toUpperCase()},
    {name: 'Class Advisor', value: timetableData.classAdvisor}
  ]

  React.useEffect(() => {
    async function checkLoaded() {
      setStudentName(await AsyncStorage.getItem('studentName'))
      setTimetableData(JSON.parse(await AsyncStorage.getItem('timetable')))
      const currentPermissionCheck = await Notifications.getPermissionsAsync()
      setNotifications(currentPermissionCheck.granted && Boolean(await AsyncStorage.getItem('notifications')))
   }
    checkLoaded()
  }, []);

  const toggleNotifications = React.useCallback(async () => {
    if (!notifications) {
      AsyncStorage.setItem('notifications', 'true')
      await Notifications.requestPermissionsAsync()
      scheduleWeekTimeTableNotification(Notifications, timetableData)
    } else {
      AsyncStorage.removeItem('notifications')
      Notifications.cancelAllScheduledNotificationsAsync()
    }
    const currentPermissionCheck = await Notifications.getPermissionsAsync()
    setNotifications((lastState) => currentPermissionCheck.granted && !lastState)
  }, [notifications]);

  React.useEffect(() => {
    try {
      fetch("https://timetableapp.yuvaraja.workers.dev/developers", { method: 'GET' })
        .then(data => data.json())
        .then(data => setDevelopers(Array.isArray(data) ? data : []))
    } catch {}
  }, []);

  const appLogout = React.useCallback(() => {
    AsyncStorage.clear()
    Notifications.cancelAllScheduledNotificationsAsync()
    navigation.replace('TimeTableAppLanding')
  }, []);

  return (
    <ScrollView style={AppStyles.backgroundBodyColor}>
      <View style={AppStyles.ProfileContainer}>
        <View style={AppStyles.ProfileDataBox}>
          <Text style={AppStyles.ProfileDataTitle}>
            Student Profile
          </Text>
          {headers.map((headData) => 
            <View style={AppStyles.ProfileDataSplit} key={headData.name}>
              <Text style={AppStyles.ProfileDataValueBold}>
                {headData.name}
              </Text>
              <Text style={AppStyles.ProfileDataValue}>
                {headData.value}
              </Text>
            </View>
          )}
        </View>
        <View style={AppStyles.ProfileDataBox}>
          <Text style={AppStyles.ProfileDataTitle}>
            Settings
          </Text>
          <View style={AppStyles.ProfileSettingsSplit}>
            <Text style={AppStyles.ProfileDataValueBold}>
              Notifications
            </Text>
            <Switch
              trackColor={{false: '#767577', true: '#767577'}}
              thumbColor={notifications ? '#95b4f0' : '#1d3259'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleNotifications}
              value={notifications}
            />
          </View>
        </View>
        <TouchableOpacity
          style={AppStyles.ProfileLogoutButton}
          onPress={() => appLogout()}>
          <Text style={AppStyles.LandingButtonText}>
            Logout
          </Text>
        </TouchableOpacity>
        {(developers.length !== 0) && 
          <View style={{...AppStyles.ProfileDataBox, padding: 10, paddingHorizontal: 10, gap: 5 }}>
            <Text style={{...AppStyles.ProfileDataTitle, paddingHorizontal: 5, marginTop: -4 }}>
              Developer{(developers.length > 1) ? 's' : ''}
            </Text>
            <View style={AppStyles.ProfileDevelopersList}>
              {developers.map(developer => 
                <View style={AppStyles.ProfileDeveloperContainer} key={developer.name}>
                  <Image
                    source={{ uri: developer.avatar }}
                    style={{width: 118, height: 118, borderRadius: 30}}
                  />
                  <View style={AppStyles.ProfileDeveloperContentContainer}>
                    <Text style={AppStyles.ProfileDeveloperName}>
                      {developer.name}
                    </Text>
                    <Text style={AppStyles.ProfileDeveloperContent}>
                      {developer.role}
                    </Text>
                    <Text style={AppStyles.ProfileDeveloperContent}>
                      {developer.about}
                    </Text>
                    <Text
                      style={AppStyles.ProfileDeveloperLink}
                      onTouchEnd={() => Linking.openURL(developer.link.url)} 
                    >
                      {developer.link.type}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>
        }
      </View>
    </ScrollView>
  );
}

function TimeTableAppMain({ route }) {
  return (
    <BottomTab.Navigator screenOptions={({ route }) => ({
      ...AppStyles.BottomBar,
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;
        if (route.name === 'TimeTable') {
          iconName = focused ? 'calendar' : 'calendar-outline';
        } else if (route.name === 'Classes') {
          iconName = focused ? 'file-tray-full' : 'file-tray-full-outline';
        } else if (route.name === 'Profile') {
          iconName = focused ? 'person' : 'person-outline';
        }
      return <Ionicons name={iconName} size={22} color={color} />;
      }
    })}>
      <BottomTab.Screen name={Classes.name} options={AppStyles.HeaderTitleForBottomBar}>
        {props => <Classes {...props} route={route} />}
      </BottomTab.Screen>
      <BottomTab.Screen name={TimeTable.name} options={AppStyles.HeaderTitleForBottomBar}>
        {props => <TimeTable {...props} route={route} />}
      </BottomTab.Screen>
      <BottomTab.Screen name={'Profile'} options={AppStyles.HeaderTitleForBottomBar}>
        {props => <AppProfile {...props} route={route} />}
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

  React.useEffect(() => {
    setGroupedDatas(TimeTableDatas.reduce((acc, obj, index) => {
      const { department } = obj;
      if (!acc[department]) {
        acc[department] = Object({name: department.toUpperCase(), id: index, children: []});
      }
      acc[department]['children'].push(Object({name: `${romanize(obj.year)} Year - ${obj.section.toUpperCase()} Section`, id: obj._id}));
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
      } catch {}
      setLoadingLogin(false)
    }
    checkLoaded()
  }, []);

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
      </View>
    </View>
  );
}

const Stack = createStackNavigator();
const BottomTab = createBottomTabNavigator();
const Tab = createMaterialTopTabNavigator();

function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
  });

  const [appIsReady, setAppIsReady] = React.useState(false);

  React.useEffect(() => {
    if (fontsLoaded) {
      setAppIsReady(true)
    }
  }, [fontsLoaded]);

  if (!appIsReady) {
    return null;
  }

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator initialRouteName='TimeTableAppLanding'>
        <Stack.Screen name="TimeTableAppLanding" component={TimeTableAppLanding} options={{
          headerTitle: 'TimeTable App',
          headerStyle: {
            backgroundColor: '#11182f',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontSize: 22,
            fontFamily: 'Poppins_600SemiBold',
          },
        }} />
        <Stack.Screen name="TimeTableAppMain" component={TimeTableAppMain} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;