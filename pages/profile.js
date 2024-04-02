import * as React from 'react';
import { romanize } from 'romans';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { scheduleWeekTimeTableNotification } from '../utils/notifications';
import { View, Text, Switch, Image, ScrollView, TouchableOpacity, Linking } from 'react-native';

export function Profile({ navigation, Notifications }) {
  const [studentName, setStudentName] = React.useState('')
  const [timetableData, setTimetableData] = React.useState({})
  const [notifications, setNotifications] = React.useState(true)
  const [developers, setDevelopers] = React.useState([])
  const [links, setLinks] = React.useState([])
  const headers = [
    {name: 'Name', value: studentName.split(' ').map(name => name.slice(0, 1).toUpperCase() + name.slice(1).toLowerCase()).join(' ')},
    {name: 'Department', value: timetableData?.department?.toUpperCase()},
    {name: 'Year', value: Number.isInteger(timetableData?.year) ? romanize(timetableData.year) : undefined},
    {name: 'Section', value: timetableData?.section?.toUpperCase()},
    {name: 'Class Advisor', value: timetableData?.classAdvisor}
  ]

  React.useEffect(() => {
    async function checkLoaded() {
      const currentPermissionCheck = await Notifications.getPermissionsAsync()
      setNotifications(currentPermissionCheck.granted && Boolean(await AsyncStorage.getItem('notifications')))
   }
    checkLoaded()
  }, []);

  React.useEffect(() => {
    AsyncStorage.getItem('studentName')
      .then(data => setStudentName(data))
    AsyncStorage.getItem('timetable')
      .then(data => setTimetableData(JSON.parse(data)))
    AsyncStorage.getItem('developers')
      .then(data => Array.isArray(JSON.parse(data)) ? setDevelopers(JSON.parse(data)) : false)
    AsyncStorage.getItem('links')
      .then(data => Array.isArray(JSON.parse(data)) ? setLinks(JSON.parse(data)) : false)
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
    fetch("https://timetableapp.yuvaraja.workers.dev/developers", { method: 'GET' })
      .then(data => data.json())
      .then(data => {
        if (Array.isArray(data)) {
          setDevelopers(data)
          AsyncStorage.setItem('developers', JSON.stringify(data))
        }
      })
      .catch(() => {})
    fetch("https://timetableapp.yuvaraja.workers.dev/links", { method: 'GET' })
      .then(data => data.json())
      .then(data => {
        if (Array.isArray(data)) {
          setLinks(data)
          AsyncStorage.setItem('links', JSON.stringify(data))
        }
      })
      .catch(() => {})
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
          <View style={AppStyles.ProfileDataSplit}>
            <Text style={AppStyles.ProfileDataValueBold}>
              {headers[0].name}
            </Text>
            <Text style={AppStyles.ProfileDataValue}>
              {headers[0].value}
            </Text>
          </View>
          <View style={AppStyles.ProfileDataSpaceBetweem}>
            {headers.slice(1, 4).filter(headData => headData.value != undefined).map((headData) => 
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
          {headers.slice(4).filter(headData => headData.value != undefined).map((headData) => 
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
            <Ionicons name="notifications-sharp" size={20} style={{ marginBottom: 3, marginRight: 1 }} color="white" />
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
          <Ionicons name="log-out" size={22} color="white" />
        </TouchableOpacity>
        {(links.length !== 0) &&
          <View style={AppStyles.ContactBox}>
            <Text style={AppStyles.ProfileDataTitle}>
              Contact
            </Text>
            {links.map((link, index) =>
              <TouchableOpacity
                key={index}
                style={AppStyles.ContactInner}
                onPress={() => Linking.openURL(link.url)} 
              >
                <Ionicons name={link.icon} size={20} color={link.color} />
                <Text style={AppStyles.ContactInnerText}>
                  {link.name}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        }
        {(developers.length !== 0) && 
          <View style={{...AppStyles.ProfileDataBox, padding: 10, paddingHorizontal: 10, gap: 5 }}>
            <Text style={{...AppStyles.ProfileDataTitle, paddingHorizontal: 5, marginTop: -4 }}>
              Contributor{(developers.length > 1) ? 's' : ''}
            </Text>
            <View style={AppStyles.ProfileDevelopersList}>
              {developers.sort((f, l) => (f.priority < l.priority) ? -1 : 1).map(developer => 
                <View style={AppStyles.ProfileDeveloperContainer} key={developer.name}>
                  <Image
                    source={{ uri: developer.avatar }}
                    style={{width: 96, height: 96, borderRadius: 35}}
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
                    <TouchableOpacity
                      style={AppStyles.ProfileDeveloperLinkTouch}
                      onPress={() => Linking.openURL(developer.link.url)} 
                    >
                      <Text style={AppStyles.ProfileDeveloperLink}>
                        {developer.link.type}
                      </Text>
                    </TouchableOpacity>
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