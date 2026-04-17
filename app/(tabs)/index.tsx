import { useState, useEffect } from 'react'
import { useRouter } from 'expo-router'
import {
  Button,
  Card,
  H1,
  H3,
  H4,
  Paragraph,
  ScrollView,
  Spinner,
  YStack,
  XStack,
} from 'tamagui'
import { Trophy, Users, Calendar } from '@tamagui/lucide-icons'
import { useAuth } from '../../contexts/AuthContext'
import { supabase } from '../../lib/supabase'

interface GroupSummary {
  id: string
  name: string
  member_count: number
}

export default function HomeScreen() {
  const [groups, setGroups] = useState<GroupSummary[]>([])
  const [loading, setLoading] = useState(true)
  const { profile } = useAuth()
  const router = useRouter()

  useEffect(() => {
    fetchGroupSummary()
  }, [])

  const fetchGroupSummary = async () => {
    try {
      const { data, error } = await supabase
        .from('group_members')
        .select('group_id, groups(id, name)')
        .eq('user_id', profile?.id)
        .limit(3)

      if (error) throw error

      const groupsData = data
        ?.map((item: any) => ({
          id: item.groups.id,
          name: item.groups.name,
          member_count: 0,
        }))
        .filter(Boolean) as GroupSummary[]

      setGroups(groupsData || [])
    } catch (error) {
      console.error('Error fetching groups:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView flex={1} bg="$background">
      <YStack padding="$4" gap="$4">
        {/* Welcome Section */}
        <YStack gap="$2" paddingTop="$2">
          <H1 color="$mauve">March Mammal Madness</H1>
          <Paragraph color="$subtext1" fontSize="$5">
            Welcome back, {profile?.username}!
          </Paragraph>
        </YStack>

        {/* Info Card */}
        <Card bg="$surface0" padding="$4" gap="$3" bordered borderColor="$surface1">
          <H3 color="$blue">🏆 Tournament Info</H3>
          <Paragraph color="$text">
            64 animals compete in a single-elimination tournament across 4 regions: Tundra,
            Savanna, Rainforest, and Ocean.
          </Paragraph>
          <Paragraph color="$subtext1" fontSize="$3">
            Make your predictions, join groups with friends, and compete for the top spot on
            the leaderboard!
          </Paragraph>
        </Card>

        {/* Quick Actions */}
        <YStack gap="$3">
          <H4 color="$text">Quick Actions</H4>

          <XStack gap="$3">
            <Card
              flex={1}
              bg="$green"
              padding="$3"
              pressStyle={{ scale: 0.97 }}
              onPress={() => router.push('/(tabs)/groups')}
              cursor="pointer"
            >
              <YStack items="center" gap="$2">
                <Users size={32} color="$crust" />
                <Paragraph color="$crust" fontWeight="bold" textAlign="center">
                  My Groups
                </Paragraph>
              </YStack>
            </Card>

            <Card
              flex={1}
              bg="$blue"
              padding="$3"
              pressStyle={{ scale: 0.97 }}
              onPress={() => router.push('/(tabs)/results')}
              cursor="pointer"
            >
              <YStack items="center" gap="$2">
                <Trophy size={32} color="$crust" />
                <Paragraph color="$crust" fontWeight="bold" textAlign="center">
                  Results
                </Paragraph>
              </YStack>
            </Card>
          </XStack>
        </YStack>

        {/* Recent Groups */}
        {loading ? (
          <YStack items="center" padding="$4">
            <Spinner size="large" color="$blue" />
          </YStack>
        ) : groups.length > 0 ? (
          <YStack gap="$3">
            <H4 color="$text">Your Groups</H4>
            {groups.map((group) => (
              <Card
                key={group.id}
                bg="$surface0"
                borderColor="$surface1"
                bordered
                padding="$3"
                pressStyle={{ scale: 0.98 }}
                onPress={() => router.push(`/group/${group.id}`)}
                cursor="pointer"
              >
                <XStack justify="space-between" items="center">
                  <Paragraph color="$text" fontWeight="bold" fontSize="$5">
                    {group.name}
                  </Paragraph>
                  <Users size={20} color="$blue" />
                </XStack>
              </Card>
            ))}
          </YStack>
        ) : (
          <Card bg="$surface0" padding="$4">
            <Paragraph color="$subtext1" textAlign="center">
              You haven't joined any groups yet.
            </Paragraph>
            <Button
              bg="$green"
              color="$crust"
              mt="$3"
              onPress={() => router.push('/(tabs)/groups')}
            >
              Join or Create a Group
            </Button>
          </Card>
        )}

        {/* How to Play */}
        <Card bg="$surface0" padding="$4" gap="$3" bordered borderColor="$surface1">
          <H4 color="$peach">How to Play</H4>
          <YStack gap="$2">
            <Paragraph color="$text">1. Join or create a group</Paragraph>
            <Paragraph color="$text">2. Make your bracket predictions</Paragraph>
            <Paragraph color="$text">3. Compete with friends</Paragraph>
            <Paragraph color="$text">4. Track results and climb the leaderboard!</Paragraph>
          </YStack>
        </Card>
      </YStack>
    </ScrollView>
  )
}
