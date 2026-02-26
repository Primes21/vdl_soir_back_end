import vine from '@vinejs/vine'

export const RegisterValidator = vine.compile(vine.object({
	name : vine.string().trim().minLength(4),
	email: vine.string().email(),
	password: vine.string().minLength(8)
}))