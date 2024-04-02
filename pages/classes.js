import * as React from 'react';
import { TimeTableBlock } from '../components/timetable';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RefreshControl, View, Text, ScrollView } from 'react-native';
import { loadTimeTableData, parseTimeTable } from "../utils/timetable";

export function Classes({ navigation, route, Notifications }) {
  const [refreshing, setRefreshing] = React.useState(true);
  const [TimeTableData, setTimeTableData] = React.useState({})
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, [currentTime]);

  const dayOfWeek = {1: 'monday', 2: 'tuesday', 3: 'wednesday', 4: 'thursday', 5: 'friday', 6: 'saturday', 0: 'sunday'}
  const timeTable = TimeTableData[dayOfWeek[currentTime.getDay()]]
  const currentTimeTable = parseTimeTable(timeTable)

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    const timetableData = await loadTimeTableData(Notifications, route.params.studentName, route.params.classDetails)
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
      const timetableData = await loadTimeTableData(Notifications, route.params.studentName, route.params.classDetails)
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
        <View style={AppStyles.CurrentTimeMain}>
          <Text style={AppStyles.CurrentTime12H}>
            {currentTime.toLocaleTimeString()}
          </Text>
          <Text style={AppStyles.CurrentTimeDate}>
            {{1: 'monday', 2: 'tuesday', 3: 'wednesday', 4: 'thursday', 5: 'friday', 6: 'saturday', 0: 'sunday'}[currentTime.getDay()]}, {currentTime.getDate()} {{0: 'january', 1: 'february', 2: 'march', 3: 'april', 4: 'may', 5: 'june', 6: 'july', 7: 'august', 8: 'september', 9: 'october', 10: 'november', 11: 'december'}[currentTime.getMonth()]}, {currentTime.getFullYear()}
          </Text>
        </View>
        {((currentTimeTable.length === 0) && (!refreshing)) ? 
          <View style={AppStyles.noClassesContainer}>
            <Ionicons name={'calendar'} size={44} color={'#fff'} />
            <Text style={AppStyles.noClasses}>
              There's no Classes Scheduled Today, Check the TimeTable Tab to View Upcoming classes
            </Text>
          </View>
        :
          <>
            {(currentTimeTable.filter((data) => (data.start < currentTime) && (currentTime < data.end)).length > 0) &&
              <View>
                <Text style={AppStyles.homeContentTitle}>
                  Ongoing Class
                </Text>
                <TimeTableBlock backgroundColor={['#1d3259', '#11203a']} data={currentTimeTable.filter((data) => (data.start < currentTime) && (currentTime < data.end))[0]} subjects={TimeTableData.subjects} />
              </View>
            }
            {(currentTimeTable.filter((data) => (currentTime < data.start)).length > 0) &&
              <View>
                <Text style={AppStyles.homeContentTitle}>
                  Upcoming Classes
                </Text>
                {currentTimeTable.filter((data) => (currentTime < data.start)).map((data, index) => 
                  <TimeTableBlock data={data} subjects={TimeTableData.subjects} key={index} />
                )}
              </View>
            }
            {(currentTimeTable.filter((data) => (currentTime > data.end)).length > 0) &&
              <View>
                <Text style={AppStyles.homeContentTitle}>
                  Previous Classes
                </Text>
                {currentTimeTable.filter((data) => (currentTime > data.end)).sort((a, b) => (a.start > b.start) ? -1 : 1).map((data, index) => 
                  <TimeTableBlock opacity={0.8} backgroundColor={['#16191c', '#0f141c', '#16191c']} data={data} subjects={TimeTableData.subjects} key={index} />
                )}
              </View>
            }
          </>
        }
      </View>
    </ScrollView>
  );
}