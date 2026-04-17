import { Card, H4, Paragraph, YStack, XStack } from 'tamagui'
import { Animal } from '../lib/tournament-data'

interface AnimalCardProps {
  animal: Animal
  selected?: boolean
  onPress?: () => void
  disabled?: boolean
}

export function AnimalCard({ animal, selected, onPress, disabled }: AnimalCardProps) {
  return (
    <Card
      elevate
      size="$3"
      bordered
      bg={selected ? '$blue' : '$surface0'}
      borderColor={selected ? '$sapphire' : '$surface1'}
      pressStyle={{ scale: disabled ? 1 : 0.97 }}
      onPress={disabled ? undefined : onPress}
      opacity={disabled ? 0.5 : 1}
      cursor={disabled ? 'default' : 'pointer'}
      animation="quick"
      padding="$3"
    >
      <YStack gap="$2">
        <XStack justify="space-between" items="center">
          <H4 color={selected ? '$crust' : '$text'} fontSize="$5">
            {animal.name}
          </H4>
          <Paragraph
            color={selected ? '$crust' : '$overlay1'}
            fontSize="$2"
            fontWeight="bold"
          >
            #{animal.seed}
          </Paragraph>
        </XStack>
        
        <Paragraph
          color={selected ? '$mantle' : '$subtext1'}
          fontSize="$2"
          fontStyle="italic"
        >
          {animal.scientificName}
        </Paragraph>
        
        <XStack gap="$2" flexWrap="wrap">
          <Paragraph
            color={selected ? '$mantle' : '$subtext0'}
            fontSize="$1"
            bg={selected ? '$sky' : '$surface1'}
            paddingHorizontal="$2"
            paddingVertical="$1"
            borderRadius="$2"
          >
            {animal.habitat}
          </Paragraph>
          <Paragraph
            color={selected ? '$mantle' : '$subtext0'}
            fontSize="$1"
            bg={selected ? '$sky' : '$surface1'}
            paddingHorizontal="$2"
            paddingVertical="$1"
            borderRadius="$2"
          >
            {animal.weight}
          </Paragraph>
        </XStack>
      </YStack>
    </Card>
  )
}

