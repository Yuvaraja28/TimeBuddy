import * as React from 'react';
import { TimeTableBlock } from '../components/timetable';
import { RefreshControl, View, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadTimeTableData, parseTimeTable } from "../utils/timetable";
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const WeekDaysTab = createMaterialTopTabNavigator();

export function TimeTable({ navigation, route, Notifications }) {
  return (
    <WeekDaysTab.Navigator initialRouteName={{1: 'monday', 2: 'tuesday', 3: 'wednesday', 4: 'thursday', 5: 'friday', 6: 'saturday', 0: 'monday'}[new Date().getDay()]}>
      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(days =>
        <WeekDaysTab.Screen key={days} name={days.toLowerCase()} options={{...AppStyles.DateTabBar, swipeEnabled: false, tabBarLabel: days.slice(0, 3) }}>
          {props => <TimeTableScreen {...props} rootRoute={route} Notifications={Notifications} />}
        </WeekDaysTab.Screen>
      )}
    </WeekDaysTab.Navigator>
  );
}

export function TimeTableScreen({ navigation, route, rootRoute, Notifications }) {
  const [refreshing, setRefreshing] = React.useState(true);
  const [TimeTableData, setTimeTableData] = React.useState({})
  const currentTimeTable = parseTimeTable(TimeTableData[route.name])

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    const timetableData = await loadTimeTableData(Notifications, rootRoute.params.studentName, rootRoute.params.classDetails)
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
      const timetableData = await loadTimeTableData(Notifications, rootRoute.params.studentName, rootRoute.params.classDetails)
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