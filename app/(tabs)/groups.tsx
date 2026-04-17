import { useState, useEffect } from 'react'
import { useRouter } from 'expo-router'
import {
  Button,
  Card,
  H2,
  H4,
  Input,
  Paragraph,
  ScrollView,
  Spinner,
  XStack,
  YStack,
  Separator,
} from 'tamagui'
import { Users, Plus, LogIn } from '@tamagui/lucide-icons'
import { useAuth } from '../../contexts/AuthContext'
import { supabase } from '../../lib/supabase'
import { generateInviteCode, formatDate } from '../../lib/utils'
import { useToastController } from '@tamagui/toast'

interface Group {
  id: string
  name: string
  invite_code: string
  owner_id: string
  created_at: string
  member_count?: number
}

export default function GroupsScreen() {
  const [groups, setGroups] = useState<Group[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showJoinForm, setShowJoinForm] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [creating, setCreating] = useState(false)
  const [joining, setJoining] = useState(false)
  const { user } = useAuth()
  const router = useRouter()
  const toast = useToastController()

  useEffect(() => {
    if (user) {
      fetchGroups()
    }
  }, [user])

  const fetchGroups = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('group_members')
        .select('group_id, groups(id, name, invite_code, owner_id, created_at)')
        .eq('user_id', user?.id)

      if (error) throw error

      const groupsData = data
        ?.map((item: any) => item.groups)
        .filter(Boolean) as Group[]
      
      setGroups(groupsData || [])
    } catch (error: any) {
      toast.show('Error', { message: error.message })
    } finally {
      setLoading(false)
    }
  }

  const createGroup = async () => {
    if (!groupName.trim()) {
      toast.show('Error', { message: 'Please enter a group name' })
      return
    }

    try {
      setCreating(true)
      const code = generateInviteCode()

      const { data: group, error: groupError } = await supabase
        .from('groups')
        .insert({
          name: groupName,
          invite_code: code,
          owner_id: user?.id,
        })
        .select()
        .single()

      if (groupError) throw groupError

      // Add creator as member
      const { error: memberError } = await supabase
        .from('group_members')
        .insert({
          group_id: group.id,
          user_id: user?.id,
        })

      if (memberError) throw memberError

      toast.show('Success', { message: `Group created! Code: ${code}` })
      setGroupName('')
      setShowCreateForm(false)
      fetchGroups()
    } catch (error: any) {
      toast.show('Error', { message: error.message })
    } finally {
      setCreating(false)
    }
  }

  const joinGroup = async () => {
    if (!inviteCode.trim()) {
      toast.show('Error', { message: 'Please enter an invite code' })
      return
    }

    try {
      setJoining(true)
      
      // Find group by invite code
      const { data: group, error: groupError } = await supabase
        .from('groups')
        .select('*')
        .eq('invite_code', inviteCode.toUpperCase())
        .single()

      if (groupError || !group) {
        toast.show('Error', { message: 'Invalid invite code' })
        return
      }

      // Check if already a member
      const { data: existing } = await supabase
        .from('group_members')
        .select('*')
        .eq('group_id', group.id)
        .eq('user_id', user?.id)
        .single()

      if (existing) {
        toast.show('Info', { message: 'You are already in this group' })
        setInviteCode('')
        setShowJoinForm(false)
        return
      }

      // Join group
      const { error: memberError } = await supabase
        .from('group_members')
        .insert({
          group_id: group.id,
          user_id: user?.id,
        })

      if (memberError) throw memberError

      toast.show('Success', { message: `Joined ${group.name}!` })
      setInviteCode('')
      setShowJoinForm(false)
      fetchGroups()
    } catch (error: any) {
      toast.show('Error', { message: error.message })
    } finally {
      setJoining(false)
    }
  }

  if (loading) {
    return (
      <YStack flex={1} items="center" justify="center" bg="$background">
        <Spinner size="large" color="$blue" />
      </YStack>
    )
  }

  return (
    <YStack flex={1} bg="$background" padding="$4" gap="$4">
      <H2 color="$mauve">My Groups</H2>

      <XStack gap="$2">
        <Button
          flex={1}
          bg="$green"
          color="$crust"
          icon={Plus}
          onPress={() => {
            setShowCreateForm(!showCreateForm)
            setShowJoinForm(false)
          }}
        >
          Create Group
        </Button>
        <Button
          flex={1}
          bg="$blue"
          color="$crust"
          icon={LogIn}
          onPress={() => {
            setShowJoinForm(!showJoinForm)
            setShowCreateForm(false)
          }}
        >
          Join Group
        </Button>
      </XStack>

      {showCreateForm && (
        <Card bg="$surface0" padding="$3" gap="$3">
          <H4 color="$text">Create New Group</H4>
          <Input
            placeholder="Group Name"
            value={groupName}
            onChangeText={setGroupName}
            bg="$surface1"
            borderColor="$surface2"
            color="$text"
            placeholderTextColor="$overlay0"
          />
          <Button
            bg="$green"
            color="$crust"
            onPress={createGroup}
            disabled={creating}
          >
            {creating ? <Spinner color="$crust" /> : 'Create'}
          </Button>
        </Card>
      )}

      {showJoinForm && (
        <Card bg="$surface0" padding="$3" gap="$3">
          <H4 color="$text">Join Group</H4>
          <Input
            placeholder="Invite Code"
            value={inviteCode}
            onChangeText={(text) => setInviteCode(text.toUpperCase())}
            autoCapitalize="characters"
            bg="$surface1"
            borderColor="$surface2"
            color="$text"
            placeholderTextColor="$overlay0"
          />
          <Button
            bg="$blue"
            color="$crust"
            onPress={joinGroup}
            disabled={joining}
          >
            {joining ? <Spinner color="$crust" /> : 'Join'}
          </Button>
        </Card>
      )}

      <Separator borderColor="$surface1" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <YStack gap="$3" paddingBottom="$4">
          {groups.length === 0 ? (
            <Card bg="$surface0" padding="$4">
              <Paragraph color="$subtext1" textAlign="center">
                You haven't joined any groups yet.
              </Paragraph>
              <Paragraph color="$subtext1" textAlign="center" mt="$2">
                Create a new group or join one with an invite code!
              </Paragraph>
            </Card>
          ) : (
            groups.map((group) => (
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
                  <YStack flex={1} gap="$1">
                    <H4 color="$text">{group.name}</H4>
                    <Paragraph color="$subtext1" fontSize="$2">
                      Code: {group.invite_code}
                    </Paragraph>
                    <Paragraph color="$subtext0" fontSize="$1">
                      Created {formatDate(group.created_at)}
                    </Paragraph>
                  </YStack>
                  <Users size={24} color="$blue" />
                </XStack>
              </Card>
            ))
          )}
        </YStack>
      </ScrollView>
    </YStack>
  )
}
