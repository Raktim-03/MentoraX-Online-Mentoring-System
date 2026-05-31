--basic queries---

select * from users;        --get all users
select name, role from users;        --get name and role of all users

--get mentees 
select * from users 
where role = 'mentor'; 

--select specific mentee by name
select * from users 
where role = 'mentee'
and username  = 'raktim18';

--order by name
select * from users
order by name;

--get latest users
select * from users
order by user_id desc;

--limited results
select * from users
limit 2;

 
 ---join queries---

 ---get mentor and mentee names and assigned date---

 select
	mentor_user.name as mentor_name,                    --temporary name for mentor's name
	mentee_user.name as mentee_name,                    --temporary name for mentee's name
	pairing.assigned_date

from pairing
join mentor
on pairing.mentor_id = mentor.user_id                   --joining mentor table to get mentor details
join mentee 
on pairing.mentee_id = mentee.user_id                   --joining mentee table to get mentee details

join users as mentor_user
on mentor.user_id = mentor_user.user_id                 --joining users table to get mentor's name

join users as mentee_user
on mentee.user_id = mentee_user.user_id;                --joining users table to get mentee's name

 
 --meeting details with mentor and mentee names--

 select 
	meeting.meeting_date,
	meeting.meeting_time,
	meeting.venue,
	mentor_user.name as mentor_name,
	mentee_user.name as mentee_name

from meeting

join pairing
on meeting.pairing_id  = pairing.pairing_id

join mentor
on pairing.mentor_id = mentor.user_id

join mentee
on pairing.mentee_id = mentee.user_id

join users as mentor_user
on mentor.user_id = mentor_user.user_id 

join users as mentee_user
on mentee.user_id = mentee_user.user_id;
