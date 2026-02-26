import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
import { hasOne } from '@adonisjs/lucid/orm'
import type { HasOne } from '@adonisjs/lucid/types/relations'
import Role from '#models/role'

export default class Adresse extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare rue: string

  @column()
  declare ville: string

  @column()
  declare userId: number

  @column()
  declare numero: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

     @hasOne(() => Role)
    declare role: HasOne<typeof Role>
}
