# GitHub Profile Finder

A responsive web application that allows users to search for any GitHub profile using the GitHub REST API. The application displays detailed profile information along with the user's public repositories in a clean and user-friendly interface.

## Features

* Search any GitHub user by username.
* View profile details including:

  * Profile picture
  * Name
  * Bio
  * Followers
  * Following
  * Public repositories
  * Location
  * Company
* Display all public repositories dynamically.
* Show repository details:

  * Repository name
  * Description
  * Public/Private status
  * Direct link to the repository
* Handles invalid usernames gracefully.
* Responsive design for desktop and mobile devices.

## Technologies Used

* HTML5
* Tailwind CSS
* JavaScript (ES6)
* GitHub REST API
* Fetch API
* Promises

## How It Works

1. Enter a GitHub username.
2. Click the **Search** button.
3. The application fetches the user's profile data from the GitHub API.
4. It then retrieves all public repositories of that user.
5. The profile information and repositories are displayed dynamically on the page.

## API Endpoints Used

* `https://api.github.com/users/{username}`
* `https://api.github.com/users/{username}/repos`

## Future Improvements

* Repository search and filtering
* Repository sorting (stars, updated date, name)
* Display programming languages used
* Show repository statistics (stars, forks, watchers)
* Dark/Light mode toggle
* Pagination for users with many repositories

## Author

**Mukul Rohilla**
