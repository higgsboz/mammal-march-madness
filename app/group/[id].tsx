import { useState, useEffect } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import {
  Button,
  Card,
  H2,
  H4,
  Paragraph,
  ScrollView,
  Spinner,
  XStack,
  YStack,
  Separator,
} from 'tamagui'
import { Trophy, Users } from '@tamagui/lucide-icons'
import { useAuth } from '../../contexts/AuthContext'
import { supabase } from '../../lib/supabase'
import { useToastController } from '@tamagui/toast'

interface GroupMember {
  id: string
  username: string
  email: string
  joined_at: string
  bracket_score?: number
}

interface GroupDetails {
  id: string
  name: string
  invite_code: string
  owner_id: string
  created_at: string
}

export default function GroupDetailScreen() {
  const { id } = useLocalSearchParams()
  const [group, setGroup] = useState<GroupDetails | null>(null)
  const [members, setMembers] = useState<GroupMember[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const router = useRouter()
  const toast = useToastController()

  useEffect(() => {
    if (id) {
      fetchGroupDetails()
    }
  }, [id])

  const fetchGroupDetails = async () => {
    try {
      setLoading(true)

      // Fetch group details
      const { data: groupData, error: groupError } = await supabase
        .from('groups')
        .select('*')
        .eq('id', id)
        .single()

      if (groupError) throw groupError
      setGroup(groupData)

      // Fetch members with their bracket scores
      const { data: membersData, error: membersError } = await supabase
        .from('group_members')
        .select(`
          id,
          joined_at,
          profiles!inner(id, username, email),
          brackets(score)
        `)
        .eq('group_id', id)

      if (membersError) throw membersError

      const formattedMembers = membersData.map((item: any) => ({
        id: item.profiles.id,
        username: item.profiles.username,
        email: item.profiles.email,
        joined_at: item.joined_at,
        bracket_score: item.brackets?.[0]?.score || 0,
      }))

      // Sort by score descending
      formattedMembers.sort((a, b) => (b.bracket_score || 0) - (a.bracket_score || 0))
      setMembers(formattedMembers)
    } catch (error: any) {
      toast.show('Error', { message: error.message })
    } finally {
      setLoading(false)
    }
  }

  const goToBracket = () => {
    router.push(`/bracket/${id}`)
  }

  if (loading) {
    return (
      <YStack flex={1} items="center" justify="center" bg="$background">
        <Spinner size="large" color="$blue" />
      </YStack>
    )
  }

  if (!group) {
    return (
      <YStack flex={1} items="center" justify="center" bg="$background" padding="$4">
        <Paragraph color="$text">Group not found</Paragraph>
      </YStack>
    )
  }

  return (
    <YStack flex={1} bg="$background" padding="$4" gap="$4">
      <YStack gap="$2">
        <H2 color="$mauve">{group.name}</H2>
        <Paragraph color="$subtext1">Invite Code: {group.invite_code}</Paragraph>
      </YStack>

      <Button
        bg="$green"
        color="$crust"
        icon={Trophy}
        size="$4"
        onPress={goToBracket}
      >
        Make Predictions
      </Button>

      <Separator borderColor="$surface1" />

      <H4 color="$text">
        <Users size={20} /> Leaderboard ({members.length} members)
      </H4>

      <ScrollView showsVerticalScrollIndicator={false}>
        <YStack gap="$2" paddingBottom="$4">
          {members.map((member, index) => (
            <Card
              key={member.id}
              bg="$surface0"
              borderColor={member.id === user?.id ? '$blue' : '$surface1'}
              bordered
              padding="$3"
            >
              <XStack justify="space-between" items="center">
                <XStack gap="$3" items="center" flex={1}>
                  <Paragraph
                    color="$overlay1"
                    fontWeight="bold"
                    fontSize="$5"
                    minWidth={30}
                  >
                    #{index + 1}
                  </Paragraph>
                  <YStack flex={1}>
                    <Paragraph
                      color={member.id === user?.id ? '$blue' : '$text'}
                      fontWeight="bold"
                    >
                      {member.username}
                      {member.id === user?.id && ' (You)'}
                    </Paragraph>
                    <Paragraph color="$subtext1" fontSize="$2">
                      {member.email}
                    </Paragraph>
                  </YStack>
                </XStack>
                <Paragraph color="$green" fontWeight="bold" fontSize="$6">
                  {member.bracket_score} pts
                </Paragraph>
              </XStack>
            </Card>
          ))}
        </YStack>
      </ScrollView>
    </YStack>
  )
}

