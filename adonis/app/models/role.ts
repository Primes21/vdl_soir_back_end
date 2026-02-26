import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import { DateTime } from 'luxon'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
// import User from '#models/user'
import Adresse from '#models/adresse'

export type RoleName = 'ADMIN' | 'APPRENANTS'

export default class Role extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'user_id' })
  declare userId: number

  @column()
  declare rue: string

  @column()
  declare ville: string

  @column()
  declare numero: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Adresse)
  declare adresse: BelongsTo<typeof Adresse>
}