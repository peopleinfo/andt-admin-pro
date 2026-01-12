## i18n

Internationalization is built with [`react-i18next`](https://react.i18next.com/). In VS Code, use the [`i18n Ally`](https://github.com/lokalise/i18n-ally) extension for helpful i18n hints.

English and Chinese are supported by default. Source files live in `src/locales`. If you add a new language, make sure the folder name follows [ISO 639-1](https://www.andiamo.co.uk/resources/iso-language-codes/) rather than an arbitrary name.

Each language should include the following structure:

```bash
├── locales
│   ├── README.md
│   ├── en-US
│   │   ├── authority.json             # Auth-related, e.g. login page
│   │   ├── common.json                # Common fields, e.g. menus, buttons, tips
│   │   ├── form.json                  # Form-related, e.g. fields and validations
│   │   ├── preferences.json           # Preferences, e.g. theme, font size
│   │   ├── widgets.json               # Preference widgets, e.g. system update
│   │   ├── -----------                # Page-level translation files
│   │   ├── system.json                # System management pages
│   │   ├── home.json                  # Home page
│   │   ├── about.json                 # About page
│   │   └── personal-center.json       # Personal center
```

When you add a new route, just add the corresponding file.

## i18n Key Conventions

This project prefers nested keys in translation JSON instead of flat keys, for example:

```json
{
	"a": {
		"b": {
			"c": "..."
		}
	}
}
```

You can also switch to a flat style if you prefer.

For more details, see the [i18n docs](https://condorheroblog.github.io/react-antd-admin/docs/zh/guide/advanced/locale).
