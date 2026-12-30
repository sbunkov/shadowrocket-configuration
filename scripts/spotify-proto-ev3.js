/**
 * Author: devchristian1337
 * Purpose: auto-generated Spotify bootstrap/customize patch; original sources are kept in full/src/proto.js
 * and the configuration snapshots in full/src/config (packed losslessly into lazy-parsed SNAPSHOT_*_JSON strings).
 * Build: node full/tools/build-spotify.mjs (unminified JS for auditability). Source SHA-256: 6f569f58dd004dc4be3bd2760da7dab85e72e26fdcbf9f6ac5ee20b8d3ea3da4
 */
/**
 * Author: devchristian1337
 * Source of Scripts/Spotify/spot-proto-ev3.js. Edit this file, then run "npm run build" from the repository
 * root to regenerate the script: the build inlines the configuration snapshots of src/Spotify/config.
 *
 * Patches the Spotify responses that carry the remote configuration and the account attributes:
 * bootstrap/v1/bootstrap and user-customization-service/v1/customize (both together), and since app 9.1.98
 * remote-config-resolver/v3/configuration (the configuration alone, refreshed after login) and
 * nebula/v1/configuration/attributes (the account attributes alone). The protobuf is walked field by
 * field and only the known path is rewritten; every other field, known or not, is copied verbatim, so a
 * new field added by the app is never dropped.
 *
 *   BootstrapMessage        2: wrapper -> 1: success -> 1: CustomizeMessage    3: trials facade (removed)
 *   CustomizeMessage        1: UcsResponse (success)   2: error
 *   remote-config-resolver  ResolveResponse (1: ResolveConfiguration) at the top level
 *   nebula attributes       AccountAttributesResponse at the top level
 *   UcsResponse             1: ResolveResponse  3: AccountAttributesResponse  5: fetch time
 *   ResolveResponse         1: ResolveConfiguration
 *   ResolveConfiguration    1: assignment id  2: fetch time  3: AssignedValue (repeated)  4: policy snapshot
 *   AssignedValue           1: {1 scope, 2 name}  2: metadata  3: {1 bool}  4: {1 int32}  5: {1 enum string}
 *   AccountAttributesResponse  1: map entry {1 key, 2 AccountAttribute {2 bool, 3 int64, 4 string}}
 *
 * The resolved configuration is replaced by a Premium snapshot matching the app version (one for apps
 * older than 9.1.76, one for 9.1.76 and newer), parsed lazily on demand only when a configuration is
 * actually rewritten. The live messaging assignments of the account are kept, then the ad, upsell and
 * capping rules are applied and the account attributes are set to Premium.
 */
var SNAPSHOT_COMMON_JSON = '{"scopes":["ios-learning-homeonboardingpage-impl","core-player","ios-playbackcontrol-audiovideoswitcher-impl","ios-feature-nowplaying-elements","ios-home-evopage-impl","ios-discovery-previewelement-impl","ios-audio-journey","ios-feature-audio-journey","ios-progressstate-model-impl","ios-progressstate-durationformatter-impl","core-prefetch-feature","core-automix","core-connect-feature","ios-feature-auth","ios-feature-googleassistantintegration","ios-feature-spotifyappprotocol","core-metadata-feature","ios-feature-performancemetrics","ios-feature-performancesdkintegration","ios-feature-hearables","ios-feature-share","core-offline","core-collection-feature","ios-feature-yourlibrarymusic","ios-feature-remoteconfiguration","ios-feature-unauth","ios-feature-alexaaccountlinking","ios-feature-partner","core-bitrate","ios-feature-share-menu","ios-feature-screen-recording-detection","ios-feature-nowplaying","ios-feature-crashreporter","core-podcast-ads","ios-system-audioadpictureinpicturecoordinator","ios-feature-settings","ios-feature-browse","ios-feature-marquee","core-show-cosmos","core-remote-config","core-image","core-image-resolve","core-download","ios-feature-creditsplus-creditspluscard","core-context-track-exts","ios-feature-readalong","ios-feature-episodecompanioncontent","ios-feature-lockscreen","ios-feature-companioncontent","ios-feature-nowplayingbar","ios-feature-blendentity","ios-feature-reporting-menuaction","ios-liveaudio-livestreampage","ios-feature-nowplayingliveroom","ios-feature-liveroomplayer","ios-system-listeningparties","core-audio-track-player","cpp-player-rendering-renderer","ios-feature-podcastpolls","ios-contextualattributesmanager-contextualsignals-impl","ios-feature-contextualattributesmanager","ios-feature-comments","ios-feature-notificationsv2","ios-prerelease-feature","core-track-info-provider-feature","core-context-track-decorators-feature","ios-learning-course-page-impl","ios-watchfeed-npvprovider","ios-prerelease-nowplayingviewprovider-impl","ios-feature-content-layer-platform","ios-nowplaying-scroll-impl","ios-feature-encore-experiments","core-ads","ios-feature-search","ios-feature-premiumaccountmanagement","ios-feature-videocoordinator","ios-feature-gatedcontent","ios-watchfeed-feature-impl","ios-device-predictability","ios-feature-nowplaying-modes","ios-feature-liveevents-contextmenu","ios-feature-containerui","ios-feature-nowplaying-viewpageimpl","ios-listuxplatform-freetierplaylistpage-impl","ios-personalizedsets-recsquality-impl","ios-endless-aidjinteractivity-impl","ios-endless-djsettings-impl","ios-betamax-sdkintegration","ios-accessory-onboarding","ios-musicvideos-interceptor-impl","ios-playlistuxplatformconsumers-musicvideoplaylistplugin","ios-musicvideos-musicvideoplaylistimpl","ios-feature-cast","ios-feature-messagebox","ios-upcoming-releaseshubpage-impl","ios-browse-browsepage-impl","ios-subscriptionmanagement-removememberpage-impl","ios-memberdetailspage-impl","ios-subscriptionmanagement-allocationrequestdialogpage-impl","ios-nowplaying-contentlayers-impl","ios-videorecommendations-npvprovider-impl","ios-feature-chapterslist","ios-share-podcast-timestamp-provider","core-audio-track-player-feature","ios-feature-episodechapters","ios-home-podcastfollowfeedpage-impl","ios-videorecommendations-elements-impl","ios-messaging-reduceinterventions-impl","ios-feature-createmenu","ios-campfire-properties-impl","ios-feature-premium-destination-badge","ios-feature-connectivity","ios-feature-lyrics","ios-playbackcontrol-podcastplaybackspeedplatform-impl","ios-system-your-plan-sidedrawer","ios-feature-carplayv2","ios-feature-externalintegration","core-segment-context-loader-feature","ios-search-recentslist-impl","ios-livesharing-google-meet","ios-sociallisteningpartnerintegrations-controller-impl","ios-planoverviewpage-impl","ios-feature-unboxing-hub","ios-feature-unboxingentrypointavailability","ios-jam-jam","ios-ignoreinrecs-ignoreinrecs-impl","ios-partneraiassistant-metawearables","ios-jam-learnmoresheet","ios-jam-messaginguiimpl","ios-jam-pendingrequestssheet","ios-sociallistening-attachments-impl","ios-jam-canceljoinrequestsheet","ios-feature-sociallisteningconnectentitylogic","ios-jam-hostapprovalimpl","ios-feature-jamdevicepickerintegration","core-curation-state-feature","core-your-library-feature","ios-podcastuiplatform-podcastimpl","ios-feature-connectflags","core-playlist-feature","ios-endless-djmusic-impl","ios-feature-yourupdates","core-offline-search-feature","ios-feature-live","ios-feature-watchplatform","core-show-context-loader-feature","core-stream-reporting-feature","ios-feature-login","ios-feature-encoreintegration","ios-feature-premiumdestination","ios-feature-eventsender","ios-feature-connectnotifications","ios-feature-assistedcurationmigration","ios-feature-assistedcuration","core-media-parsers-feature","ios-feature-canvas","ios-feature-localfiles","core-offline-playable-cache-feature","ios-feature-datasaver","ios-system-smartshuffle","ios-feature-podcast-interactivity-components","core-storage","core-podcast-ads-feature","ios-feature-sleeptimer","ios-feature-socialrecommendationsassistedcurationplugins","ios-feature-connectui","ios-feature-daylist-share","ios-feature-video","ios-watchfeed-impl","ios-system-nowplayingviewmerch","ios-feature-alignedcuration","ios-feature-accessorymanager","ios-feature-ontour","ios-feature-freetierartist","ios-feature-freetierplaylist","ios-rc-observable-aa-test","ios-feature-phone-number-signup","ios-feature-shareplay","ios-sociallistening-localnetworkbroadcasting","ios-feature-yourlibaryx","ios-learning-courseupsellpage-impl","ios-feature-podcastepisode","ios-learning-courseupsellpresenter-impl","ios-feature-podcast","ios-podcastuiplatform-podcastcontextmenu-impl","ios-home-performanceinstrumentation-impl","core-playback-platform","ios-quickstart-pivot","ios-cardetection-jumpstarttrigger-impl","ios-feature-navigation","ios-feature-freetiertrack","ios-feature-inlineintegrations","ios-feature-clientmessagingplatform","ios-account-common","ios-system-available-plans-page","core-context-track-color","ios-bluetooth-logger-impl","ios-artist-releases-impl","ios-system-embeddedctacards","ios-artistabout-artistaboutcard-impl","ios-share-podcast-sharing","ios-feature-excerpts","ios-feature-highlightsstats","ios-bluetooth-scanning-impl","ios-short-link-branch","ios-feature-sociallisteninginvitationflow","ios-sociallistening-localnetworksessionfinder","ios-podcastuiplatform-episodedescriptioncard-impl","ios-feature-allboarding","core-content-formats-feature","ios-offline-error-impl","core-pending-events","ios-adsembedded-embeddedctaelements-impl","ios-feature-yourlibrarypodcast","core-offline-playable-cache-esperanto-feature","ios-feature-contextualshuffle","ios-feature-encoreexperiments","ios-feature-blendinvitation","ios-feature-bluetoothacquisition","ios-feature-playlistcreation","ios-listuxplatformconsumers-curatecontextplugin","ios-feature-settings-platform","ios-feature-ads","ios-feature-collectiondataloader","ios-feature-collectionplatformlegacy","ios-share-destinationhandler-impl","ios-voting","core-time-stretcher-advanced-feature","ios-sociallistening-joingroupsession-impl","ios-remoteconfiguration-bootstrap-impl","ios-feature-ondemandtrial","ios-system-campaigns","core-common-capping","ios-smartshuffle-npvscrollrecscard-impl","ios-feature-usergeneratedcoverart","ios-account-switching-ui","ios-feature-audiobook-capping","core-audiobook-sequence-provider-feature","ios-account-switching","ios-offline-playablecache-impl","ios-feature-yourepisodes","ios-jam-socialradarreceiver","ios-jam-socialradarsender","ios-feature-scanner","ios-feature-advertiser","ios-feature-screenshot-detection","ios-feature-addtoplaylist","ios-feature-jam-platformimpl","ios-videorecommendations-component-impl","ios-auto-add-accounts","ios-lockscreen-coldstart-impl","ios-feature-playlist","ios-feature-remotedownloads-ui","ios-feature-remotedownloads-offline2","core-resumption","ios-listuxplatformconsumers-defaulttracktraitsplugin","ios-playlistuxplatformconsumers-sessioncontrol","ios-musicvideos-relatedvideopage-impl","ios-musicvideos-artistkit","ios-creativeworkcommons-retrievalrow-impl","core-social-listening-feature","ios-carintegrations-interoperabilitymonitor","ios-feature-collectionplatform","ios-hifi-remotedowngrade-impl","ios-album-albumfeatureproperties-impl","ios-feature-age-verification","ios-feature-nowplaying-fullscreen","ios-audiobook-audiobook-request-listening-hours","ios-feature-audiobook-featureproperties-impl","ios-system-audiobook-consideration-page","ios-system-add-on-management-page","core-ad-detection","core-download-feature","ios-podcast-platform-player","ios-feature-yourlibrarymusic-playlist","ios-smartshuffle-experience-impl","ios-playlistcuration-playlistcompactheader","ios-listuxplatformconsumers-playlistemptystate","ios-endless-submitfeedbackpage-impl","ios-campfire-platform-impl","ios-playlistcuration-mats","ios-feature-churnlock","ios-navigation-homecoming","ios-creator-impl","core-your-library-tags-feature","ios-playlistuxplatformconsumers-audiobook-plugin","ios-feature-premium-destination-page","ios-feature-jamuiimpl","ios-reinventfree-timecappivot-impl","ios-feature-cover-art-snake","ios-referrals-jamqueueentrypointimpl","ios-feature-podcastsettings-feature-properties-impl","core-list-player","ios-adsnowplaying-embeddednpv-impl","ios-feature-subscriptionmanagement","ios-feature-transcripts","ios-feature-magpie","ios-home-negativefeedback-impl","ios-playbackcontrol-playbackspeed-impl","ios-listening-activity","ios-martini-npvcardprovider-impl","ios-feature-aiagent","core-mdata","ios-feature-nowplaying-publisherskit","ios-subscriptionmanagement-regularmembersubaccountdetailspage-impl","ios-sociallisteningpartnerintegrations-ui-impl","ios-feature-appintentsrouter","ios-feature-profile","ios-gen-alpha-account-creation","ios-campfire-notification-nudges-impl","ios-partneraiassistant-playbackcontroller","ios-campfire-chatcontentpickerpage-impl","ios-offline-backgrounddownloads-impl","ios-feature-betamaxofflinecoordinator","ios-feature-stickers","ios-feature-collectionartist-artistimpl","ios-martini-agentpage-impl","ios-devicelocation-consent-impl","ios-trendingnearyou-playlist-impl","ios-devicelocation-locationrefresh-impl","ios-feature-adsbase","ios-feature-limited-experience-indicator","ios-datasaver-automatic-impl","ios-settings-connectivitypageplugin-impl","ios-settings-rootpage-impl","ios-subscriptionmanagement-premiumaccountmanagementv2page-impl","core-connectivity-pubsub","ios-adaptivelayout-experimentationmanager","ios-creator-credits-element-impl","ios-creator-creatorelement-impl","ios-feature-home-funkispage","ios-feature-nowplaying-settings","ios-feature-queue","ios-playlist-curation-mats-impl","ios-feature-bluejay","ios-feature-merch","ios-feature-prerelease-element","ios-feature-fandom-hub-scroll-card","ios-feature-browse-genre","ios-system-gp","ios-system-addon-consideration-page","ios-feature-assistedcuration-pluginregistry","ios-proximity-detector","ios-entitysegments-impl","ios-creativeworkcommons-cover-art-tilt-configuration-kit","ios-pagematch-featureproperties-impl","ios-feature-sidedrawer-platform","ios-multisongcontent-configuration","ios-video-videocontent-settings-impl","ios-subscriptionmanagement-videosettingspage-impl","ios-recents-datasource-impl","ios-feature-activeaudiorouteprovider","core-scrobble","ios-pagematch-pagematchchipelement-impl","core-restrictions","ios-listuxplatformconsumers-playableaudiobooklensplugin","ios-recaps-recapsmanager-impl","ios-feature-deadendsui","ios-feature-instreamads","ios-songdna-featureproperties","ios-home-cncontextmenu","ios-recents-page-impl","ios-betamax-observability","ios-music-quiz-npv-integration-impl","ios-musicquiz-gameplaypage-impl","ios-agesignals-appstoreagerange-impl","ios-partneraiassistant-naturallanguageurihandler","ios-multiplayer-player-impl","ios-streamreporting-common-impl","ios-zephyr","ios-widgets-widgetremoteconfig-impl","ios-jam-participantsettingspageimpl","ios-jam-queueintegrationimpl","ios-jam-remote-notifications","ios-feature-bluetoothflags","ios-feature-jam-attachmentsimpl","ios-feature-equalizer","core-equalizer-feature","ios-offline-bulkredownload-impl","core-jam","ios-feature-share-formats","ios-gen-alpha","ios-mediatrimmer-mediatrimmer-impl","ios-playlistmixing-createmenuitemimpl","ios-feature-taste-profile-page-impl","ios-system-highlightsstats","ios-adsplatform-adscontextmenubutton-impl","core-timeline-conductor","ios-listuxplatformconsumers-episoderowplugin-impl","ios-feature-tap","ios-listuxplatformconsumers-thisisartistheaderplugin"],"realms":["exp-planner"],"shared":[[13,"source_application_denylist_enabled",true,10622,0,12651],[16,"audio_files_prefetch_critical",false,14249,0,1005414],[17,"should_instrument_with_service_system_perf_tracker",true,16873,0,1015783],[20,"is_useractivity_sharing_enabled",true,18724,0,1025828],[21,"offline2_write_resources_details_delay_milliseconds",60000,20840,0,1036211],[24,"remoteconfig_system_test","Treatment",23079,0,1046189],[24,"remoteconfig_unauth_system_test","Treatment",24080,0,1050719],[25,"remoteconfig_unauth_system_test","Treatment",25920,0,1059415],[21,"default_primary_resource_type","Video",27104,0,35761],[28,"net_fortune_coalesce_playback_id",true,34013,0,1093287],[28,"net_fortune_use_playback_stats",true,34013,0,1093287],[29,"is_facebook_canvas_sharing_enabled",true,35785,0,1060827],[30,"screen_recording_detection_instrumentation_enabled",true,36021,0,1100127],[31,"spiderman_easter_egg_enabled",true,37723,0,1110373],[32,"metric_kit_diagnostics_report_cpu_exception_stack_traces",true,40641,0,1112738],[31,"barbie_easter_egg_enabled",true,50679,0,1119211],[37,"enable_marquee_swift",true,51711,0,1119792],[38,"show_request_optimization_level","None",58705,0,1123149],[39,"dummy_fruit_example","Plum",59735,0,1123617],[40,"enable_online_size_image_resolve",true,61757,0,1120273],[40,"enable_online_image_resolve",true,61757,0,1120273],[41,"enable_projection_map_loading",true,61757,0,1120273],[42,"passthrough_episode_timeout_is_permanent",true,104395,0,1140477],[47,"companion_content_enabled",true,130827,0,1156432],[31,"artwork_unit_view_enabled",true,130827,0,1156432],[48,"information_unit_update_enabled",true,130827,0,1156432],[49,"companion_content_in_npb_enabled",true,130827,0,1156432],[45,"npv_entity_enabled",true,137736,0,1158759],[45,"read_along_entity_enabled",true,137736,0,1158759],[50,"add_tracks_enabled",true,149314,0,1163305],[45,"cover_art_mode_enabled",true,161022,0,1167557],[42,"include_playback_id_header",true,162713,0,1168110],[45,"content_layer_refresh_enabled",true,184852,0,1176244],[21,"item_state_cache_size",5000,202081,0,1182200],[59,"contextual_signals_provider_enabled",true,217598,0,1186130],[60,"home_reload_enabled",false,217598,0,1186130],[63,"listening_party_card_enabled",true,232401,0,1188856],[64,"batch_album_v4_lookups",true,241365,0,1194536],[65,"batch_artist_v4_lookups",true,241365,0,1194536],[31,"pokemon_easter_egg_enabled",true,257373,0,1199760],[31,"sanrio_easter_egg_enabled",true,280693,0,1207270],[31,"wicked_easter_egg_enabled",true,284904,0,1208516],[71,"enable_adaptive_title_entities",true,311646,0,1202976],[73,"album_presave_second_step_enabled",true,312581,0,1218665],[75,"stop_playback_on_stream_reporting_error",true,316005,0,1219550],[76,"gated_episode_query_parameter_enabled",true,318717,0,1219035],[77,"horizontal_pivoting_onboarding_setting","tooltip",321178,0,1221335],[45,"card_cc_exclude_enabled",true,324842,0,1222252],[73,"complex_episode_description_number_of_lines",3,327714,0,1223543],[73,"complex_episode_description_prefix_metadata",true,327714,0,1223543],[79,"audio_switch_button_animated_for_music_videos",true,334021,0,1221687],[72,"music_adt_enabled",true,343523,0,1227982],[33,"podcast_adt_enabled",false,343523,0,1227982],[80,"enable_report_concert_issue",true,346340,0,1225305],[73,"enable_highlight_component",true,360527,0,1231252],[84,"is_quicksilver_trigger_enabled",true,375625,0,1238501],[51,"enable_author_reporting",true,377461,0,1236822],[85,"enable_mic_permission_declined_narration",true,381771,0,1240382],[85,"enable_mic_permission_dialog_pause",true,381771,0,1240382],[29,"is_ig_audio_preview_entity_uri_enabled",true,383584,0,1241245],[87,"seeking_thumbnail_enabled",true,391474,0,1241634],[31,"scrubbing_thumbnail_enabled",true,391474,0,1241634],[31,"fullscreen_scrubbing_thumbnail_enabled",true,391474,0,1241634],[89,"play_command_interceptor_enabled",true,395542,0,1244680],[90,"enable_interceptor_on_video_rows",true,395542,0,1244680],[91,"enable_interceptor_on_video_rows",true,395542,0,1244680],[73,"video_interceptor_enabled",true,395542,0,1244680],[47,"show_video_indicator_mv",true,400075,0,1246323],[31,"wednesday_easter_egg",true,429466,0,1254251],[73,"instant_mix_section_enabled",true,430710,0,1255625],[73,"simplified_instant_mix_row_enabled",true,430710,0,1255625],[73,"optimized_instant_mix_section_enabled",true,430710,0,1255625],[106,"two_lines_for_title_for_podcasts_enabled",true,434169,0,1252512],[100,"episode_video_recs_enabled",true,434169,0,1252512],[106,"duration_label_enabled",true,434169,0,1252512],[106,"save_button_enabled",true,434169,0,1252512],[106,"inline_release_date_enabled",true,434169,0,1252512],[112,"is_get_lyrics_v2_enabled",true,448101,0,1260264],[114,"is_row_enabled",true,455090,0,1255504],[118,"gray_out_unplayable_tracks_enabled",true,463433,0,1264629],[119,"enable_integration",true,464774,0,1258221],[120,"pause_playback_delay_millis",1000,464774,0,1258221],[125,"show_track_exclude_menu_item",true,465802,0,1265469],[142,"include_cached_tracks",true,475175,0,1266534],[73,"updated_offline_header_titles_enabled",true,475175,0,1266534],[31,"playback_options_button",true,481135,0,1270613],[31,"pip_video_playback_option",true,481135,0,1270613],[144,"apple_watch_offline",true,30748,0,1080441],[51,"enable_audiobook_book_reporting",true,32011,0,1165623],[51,"enable_audiobook_chapter_reporting",true,32011,0,1165623],[18,"should_send_time_measurements",true,32014,0,1212902],[145,"show_context_loader",true,32046,0,1086069],[20,"is_instagram_direct_message_sharing_enabled",true,32092,0,1175571],[147,"delayed_sia_verification_enabled",true,32136,0,1086256],[20,"is_facebook_messenger_sharing_enabled",true,32160,0,1086296],[40,"enable_image_resolve",true,32222,0,1115941],[148,"lottie_automatic_renderingengine_enabled",false,32411,0,1090353],[31,"black_panther_easter_egg_enabled",true,32416,0,1087066],[132,"nearby_session_invitation_enabled",true,32811,0,1088543],[21,"metadata_5xx_backoff_seconds",900,33555,0,1097050],[115,"accessory_definition_from_system_enabled",true,33922,0,1092898],[149,"premium_destination_swift_content_operations_enabled",true,33956,0,1105471],[150,"should_migrate_database",true,34330,0,1263859],[72,"enable_state_fetch_system",false,35903,0,1101252],[152,"suggested_episodes_card_enabled",true,37470,0,1109353],[153,"episode_search_preview_enabled",false,37470,0,1109353],[153,"episode_preview_enabled",false,37470,0,1109353],[154,"use_platform_media_parser_for_image_loading",true,37526,0,1109553],[155,"canvas_enabled",true,37855,0,1110746],[18,"should_instrument_page_performance",true,39367,0,1111836],[156,"documents_enabled",true,40868,0,1112863],[16,"track_auto_refresh_enabled",false,40930,0,1112887],[16,"episode_auto_refresh_enabled",false,40930,0,1112887],[31,"auto_open_npv_for_video_podcasts",true,41521,0,1113304],[150,"request_compress_using","gzip",42672,0,1164048],[40,"enable_image_io_thread",true,45439,0,1115937],[157,"audio_index_should_send_report",true,47578,0,1181294],[157,"audio_index_job_period_seconds",86413,47578,0,1181294],[150,"payload_size",128000,48858,0,1269874],[112,"enable_share_link_preview_uploads",true,55040,0,1121442],[26,"account_linking_from_alexa_app",true,59741,0,1123847],[31,"video_data_saver_enabled",true,59826,0,1123869],[1,"enable_audiobook_gating_support","Enabled",60281,0,1124159],[21,"update_all_interval_milliseconds",200,61348,0,1124689],[21,"metadata_wait_for_track_info_complete",true,63956,0,1126095],[21,"custom_abp_expiry_enabled",true,65682,0,1126953],[159,"smart_shuffle_show_sheet_count",2,67684,0,1143697],[159,"enable_smart_shuffle_lens_delay_factor",5,67684,0,1143697],[159,"signal_timeout",5,67684,0,1143697],[139,"playlist_context_updater_enabled","WhenVolatileContextIsNotActive",67684,0,1143697],[159,"enable_smart_shuffle_lens_timeout",10,67684,0,1143697],[51,"enable_track_canvas_reporting",true,70795,0,1165616],[51,"enable_artist_profile_reporting",true,70819,0,1165615],[160,"enable_podcast_poll_reporting",true,70839,0,1165614],[161,"expiry_unlock_grace_music",129600,71158,0,1129987],[42,"fetch_full_internal_audio_show_episode",true,73834,0,1131433],[162,"metadata_blocking_duration",700,74820,0,1162495],[162,"podcast_preroll_ad_playback_blocking_duration",750,74820,0,1162495],[163,"enable_fade_out",true,80953,0,1134278],[164,"social_recommendations_card_enabled",true,85653,0,1136361],[21,"offline2_max_backoff_delay_milliseconds",512000,87559,0,1136698],[167,"subtitles_enabled",true,91275,0,1138277],[75,"subtitles_enabled",true,91275,0,1138277],[160,"updated_interactivity_ui_enabled",true,92108,0,1138539],[15,"content_programming_enabled",true,94952,0,1139516],[77,"stop_player_on_background_thread",true,99760,0,1178926],[168,"entrypoint_card_stop_player_on_background_thread",true,99762,0,1149102],[44,"enable_podcast_html_description",true,99990,0,1141514],[170,"curation_indicator_on_track_row_enabled",true,101696,0,1142224],[167,"bitstream_caching_ttl",604800,106000,0,1143831],[87,"should_load_on_background_thread",true,106002,0,1143833],[87,"preferred_forward_buffer_duration",2,106068,0,1143871],[87,"preferred_forward_buffer_duration_when_media_is_playing",8,106068,0,1143871],[42,"internal_request_size_data_kb",3072,107707,0,1144448],[42,"internal_request_size_type","Data",107707,0,1144448],[31,"negative_player_positions_when_seek_backward",true,115470,0,1148051],[112,"enable_lyrics",true,115475,0,1148052],[172,"enable_nowplaying_scroll_events_card",true,116712,0,1148984],[172,"nowplaying_scroll_response_cache_enabled",true,116712,0,1148984],[12,"sonos_minimum_ms_to_abort_by_transfer_to_same_device",15000,118861,0,1151140],[159,"third_party_playlist_support",true,122978,0,1153338],[112,"enable_fb_messenger",true,125069,0,1154201],[112,"enable_all_destinations",true,125069,0,1154201],[45,"share_enabled",true,128133,0,1155396],[44,"enable_transcripts",true,133659,0,1157868],[159,"detect_and_resolve_smart_linear",true,134174,0,1225332],[175,"non_observable_property","Blue",136104,0,1158385],[176,"enable_alternative_code_verification_channel",true,138243,0,1175851],[150,"heartbeat_interval",300,149003,0,1164045],[150,"heartbeat_retry_interval",30,149003,0,1164045],[29,"is_snapchat_lens_enabled",true,149875,0,1163531],[1,"enable_audiobook_navigation_node",true,150602,0,1163819],[150,"network_request_timeout",30,151274,0,1164047],[150,"send_events_on_bcd_event",true,151276,0,1164046],[177,"is_shareplay_enabled",true,155015,0,1165678],[116,"enable_content_filtering",true,156348,0,1166233],[21,"metadata_refresh_interval_seconds",3600,157532,0,1166491],[177,"is_shareplay_enabled_on_cars",false,165396,0,1169016],[186,"enable_local_fetchers",true,169003,0,1171533],[186,"enable",true,169003,0,1171533],[188,"trigger_enabled",true,171490,0,1171371],[62,"nen_opt_in_position",2,174235,0,1212491],[21,"offline_extracted_color",true,184134,0,1175966],[195,"enable_context_track_color",true,184134,0,1175966],[31,"avoid_mode_resolver_logic_when_track_nil",true,186754,0,1177002],[31,"jam_queue_button_enabled",true,191457,0,1178685],[68,"is_enabled",true,196145,0,1180167],[197,"artist_releases_list_content_runtime_page_enabled",true,198139,0,1180786],[172,"enable_nowplaying_scroll_events_card_on_ipad",true,201591,0,1182044],[45,"should_enable_scalable_layout_on_npv_entity",true,201591,0,1182044],[58,"is_enabled_for_npv_on_ipad",true,201591,0,1182044],[200,"is_transcripts_suggestions_for_timestamp_enabled",true,202073,0,1182197],[201,"excerpts_enabled",true,202073,0,1182197],[204,"branch_logging_level","error",205988,0,1183459],[205,"enable_social_radar_onboarding",true,206026,0,1183480],[78,"recommendation_nudge_delay",500,209881,0,1223217],[208,"skip_allboarding_for_auth",true,210375,0,1184910],[49,"data_saver_tooltip",false,212033,0,1185568],[209,"list_platform_request_timeout_seconds",40,220820,0,1188322],[77,"update_focused_item_index_while_scrolling",true,222438,0,1188965],[157,"opc_refresh_enabled",true,223660,0,1189361],[210,"enable_offline_listening_device_limit_text",true,223660,0,1189361],[21,"offline_playable_cache",true,223660,0,1189361],[157,"send_opc_report",true,223660,0,1189361],[21,"offline_playable_cache_num_keys_required",3,223660,0,1189361],[21,"offline_playable_cache_allow_default",true,223660,0,1189361],[35,"enable_offline_listening_toggle",true,223660,0,1189361],[211,"stats_interval_seconds",300,225074,0,1189843],[211,"send_pes_as_metrics_snapshot",true,225074,0,1189843],[211,"stats_enable",true,225074,0,1189843],[211,"use_event_sender_persistence_completion",true,225079,0,1189844],[150,"send_events_when_going_to_background",true,225081,0,1189861],[150,"send_events_in_bg_task",true,225081,0,1189861],[213,"new_episodes_wait_for_both_sections_to_load",true,239073,0,1193988],[214,"opc_ap_max_iterations",60,240368,0,1194313],[215,"shuffle_storage_kind","LocalSettings",244522,0,1195640],[216,"reduced_play_button_tappable_area_enabled",true,244522,0,1195640],[150,"optimize_ess",true,245440,0,1195955],[209,"list_platform_episode_loader_throttling_milliseconds",0,250436,0,1202820],[157,"fetch_missing_images",true,251275,0,1197927],[157,"fetch_missing_track_descriptors",true,251275,0,1197927],[126,"enable_integration",true,254122,0,1198849],[218,"is_bluetooth_acquisition_enabled",true,259615,0,1200563],[170,"curation_for_external_integrations_enabled",true,260232,0,1200784],[162,"disable_ads_for_audiobook_chapters",true,269430,0,1203696],[144,"player_state_application_context_updates_enabled",true,274961,0,1205456],[219,"custom_resolver_enabled",true,280759,0,1212634],[31,"attack_on_titan_easter_egg_enabled",true,282347,0,1207938],[224,"is_gated_entity_relations_enabled",true,283314,0,1208276],[58,"should_show_polls_element_on_episode_page",true,286859,0,1209347],[58,"should_show_polls_element_on_npv",true,286859,0,1209347],[86,"enable_language_selection",true,286897,0,1209356],[77,"accessibility_playback_controls_enabled",true,287406,0,1212189],[225,"is_idaho_feed_enabled",true,290738,0,1210801],[225,"is_idaho_messages_enabled",true,290738,0,1210801],[87,"adaptive_video_min_resolution_filter_enabled",true,290748,0,1210812],[12,"observe_cpp_system_audio_output",false,291144,0,1210973],[77,"long_press_to_hide_overlays_gesture_enabled",true,293071,0,1223599],[77,"double_tap_to_like_gesture_enabled",true,293071,0,1223599],[73,"video_metadata_episodes_enabled",true,300295,0,1214460],[229,"login_trials_enabled",false,306423,0,1216800],[230,"enable_call_trials_facade",true,306423,0,1216800],[52,"add_to_calendar_enabled",true,309705,0,1218051],[79,"duration_elements_unit",true,315336,0,1219485],[1,"enable_client_side_show_resume_episode",true,320139,0,1221022],[38,"show_request_use_resumption_progress",true,322022,0,1221566],[179,"audiobook_progress_enabled",true,323223,0,1222033],[10,"media_prefetcher_cache_error_disable_seconds",300,325573,0,1222834],[31,"bottom_sheet_queue_enabled",true,328481,0,1223836],[48,"npv_scroll_card_enabled",true,332775,0,1224900],[45,"can_hide_controls_enabled",true,332775,0,1224900],[48,"npv_scroll_card_audiobooks_enabled",true,332775,0,1224900],[48,"audiobook_tabs_enabled",true,332775,0,1224900],[233,"enable_keep_previous_recommendations_in_same_position_whenever_possible",true,336547,0,1226008],[233,"npv_scroll_card_enabled_on_ipad",true,336547,0,1226008],[233,"npv_scroll_card_enabled",true,336547,0,1226008],[1,"enable_play_history_shuffle_scorer",true,336894,0,1226077],[235,"is_add_account_page_enabled",true,341388,0,1227483],[1,"audiobooks_common_capping_stopping_node","Enabled",342162,0,1227725],[236,"should_stop_player_when_capped",false,342162,0,1227725],[237,"enable_audio_capping_notification",true,342162,0,1227725],[1,"enable_sequence_player_routing",true,342162,0,1227725],[1,"enable_do_not_publish_trackless_intermediate_states",true,342162,0,1227725],[1,"enable_reset_track_sequence_on_advance_and_skip_for_sequence_player_tracks",true,342162,0,1227725],[218,"minimum_account_active_days",21,345010,0,1228581],[174,"liked_songs_static_metadata_enabled",true,345143,0,1228626],[12,"lg_wol_minimum_ms_to_abort_by_transfer_to_same_device",30000,345880,0,1228869],[12,"player_state_changed_putstate_throttling_window",50,346048,0,1228921],[12,"samsung_wol_minimum_ms_to_abort_by_transfer_to_same_device",20000,346750,0,1229255],[149,"premium_destination_hubsless",true,346954,0,1229396],[12,"command_rate_limiter_window",60000,348026,0,1229710],[12,"max_allowed_commands_per_window",60,348026,0,1229710],[235,"is_draweritem_enabled",true,348042,0,1229712],[238,"max_accounts",10,348042,0,1229712],[238,"is_enabled",true,348042,0,1229712],[61,"enable_hide_sensitive_comments",true,348181,0,1229751],[224,"hide_in_context_enabled",true,348420,0,1229873],[67,"watch_feed_in_npv_enabled",true,350275,0,1230437],[67,"watch_feed_in_npv_enabled_on_ipad",true,350275,0,1230437],[61,"enable_multi_reactions",true,350345,0,1230450],[214,"opc_deduplication_method","CanonicalTrack",351061,0,1230609],[239,"max_number_of_tracks",350,351067,0,1230610],[157,"return_ongoing_status",true,351067,0,1230610],[240,"reordering_enabled",false,353075,0,1231245],[241,"token_expiry_time_interval",10,360286,0,1233670],[242,"sending_join_token_time_interval",5000,360286,0,1233670],[243,"social_radar_close_threshold",400,360286,0,1233670],[112,"enable_sharing_v2",true,362779,0,1234461],[12,"playstation_minimum_ms_to_abort_by_transfer_to_same_device",15000,364975,0,1235128],[28,"net_fortune_fetch_enabled",true,367637,0,1235945],[179,"split_sectioned_add_to_playlist_request_enabled",false,373462,0,1237931],[100,"filter_recent_videos_enabled",true,374890,0,1238288],[237,"enable_audiobooks_stopping_on_end",true,375736,0,1238559],[80,"enable_artist_concerts_context_menu",true,375875,0,1238601],[172,"new_date_formatter_enabled",true,375876,0,1238602],[204,"is_using_branch_custom_api",true,377376,0,1239130],[248,"stream_reporting_enabled",true,384477,0,1241466],[249,"is_enabled",true,386602,0,1242135],[224,"x_hide_icon_enabled",true,387725,0,1242448],[159,"x_hide_icon_enabled",true,387725,0,1242448],[3,"x_hide_icon",true,387725,0,1242448],[250,"enable_carplay_triggers",true,389478,0,1242928],[74,"pam_prefetch_account_subscription_status",false,390344,0,1243232],[74,"billing_row_enabled",true,390344,0,1243232],[240,"video_filter_enabled",true,391528,0,1243598],[112,"is_twitter_enabled",false,392764,0,1243980],[1,"disable_repeat_on_context_change_for_search_tracks_sticky",true,396524,0,1245320],[10,"media_prefetcher_enabled",true,397121,0,1245544],[10,"media_prefetcher_feature_ads_window_size",4,397121,0,1245544],[252,"enable_remote_downloads",true,398743,0,1245955],[253,"enable_all_devices",true,398743,0,1245955],[253,"enable_manager",true,398743,0,1245955],[138,"enable_optimistic_volume_updates",true,398920,0,1246018],[12,"install_over_connect_timeout",180,399410,0,1246122],[168,"creator_row_v2_redesign_enabled",true,401493,0,1246710],[254,"progress_esperanto_use_timekeeper",true,402027,0,1246859],[73,"video_indicator_track_enabled",true,409824,0,1249156],[16,"fetch_associations_with_track_v4_enabled",true,409824,0,1249156],[257,"npv_music_video_enabled",true,409824,0,1249156],[31,"floating_music_videos_unit_enabled",true,409824,0,1249156],[21,"download_music_video_metadata",true,409824,0,1249156],[73,"track_videos_enabled",true,409824,0,1249156],[259,"track_video_indicator_enabled",true,409824,0,1249156],[91,"playlist_video_associations_enabled",true,409824,0,1249156],[1,"enable_music_video_playback",true,409824,0,1249156],[29,"is_music_video_sticker_enabled",true,409824,0,1249156],[91,"disable_playback_over_connect_speakers",true,409824,0,1249156],[51,"enable_music_videos_track_reporting",true,409824,0,1249156],[73,"video_carousel_section_enabled",true,409824,0,1249156],[2,"enable_connect_bottom_sheet",true,409824,0,1249156],[28,"net_fortune_use_flac_average_bitrate",true,410424,0,1249277],[1,"enable_keeping_playback_session_on_transfer",true,410496,0,1249297],[87,"timekeeper_sampling_rate",100,411290,0,1249560],[260,"filter_session_updates",true,412850,0,1250176],[261,"enabled",true,414444,0,1250636],[20,"is_snapchat_canvas_sharing_enabled",true,414836,0,1250717],[1,"enable_play_history_shuffle_scorer_for_all",true,416716,0,1251244],[266,"pinch_to_zoom",true,422526,0,1253128],[99,"pinch_to_zoom_horizontal_video",true,422526,0,1253128],[73,"recent_suggestions_deletion_enabled",true,424022,0,1253588],[79,"video_optionality_switch_button",true,424086,0,1253626],[75,"video_enabled_locally_setting",true,424086,0,1253626],[1,"enable_shuffle_played_tracks_order",true,425438,0,1254073],[271,"enable",true,426187,0,1254321],[271,"enable_boundary_enhancement",true,426187,0,1254321],[272,"passthrough_full_file_download",true,426187,0,1254321],[201,"disable_for_static",true,426188,0,1254322],[273,"enable_creator_timestamp",true,426188,0,1254322],[147,"recaptcha_token_timeout_millis",5000,426783,0,1254521],[12,"supports_ping_request",true,427597,0,1254718],[275,"use_product_state_experience_resolver",true,428397,0,1260633],[132,"nearby_session_enable_visibility_filter",true,428464,0,1254981],[85,"interactivity_timeout","seconds_20",430982,0,1255701],[242,"metrics_enabled",true,432434,0,1256121],[61,"enable_comments_intent_interceptor",true,433138,0,1256330],[61,"enable_pinned_comments",true,433174,0,1256345],[52,"join_web_additional_button_enabled",true,437969,0,1257804],[280,"bar_duration_snap_percentage",20,441801,0,1260133],[124,"enable_network_metadata_for_token_resolution",true,444078,0,1259572],[282,"homecoming_enabled",true,451715,0,1261758],[282,"homecoming_inactivity_period_in_minutes",120,451715,0,1261758],[260,"clear_session_on_connection_lost_timeout",10,452508,0,1261979],[139,"append_ignore_enhance_lens_to_context_url",true,452508,0,1261979],[260,"disable_jam_mode_when_session_timeout",true,452508,0,1261979],[1,"enable_shared_content_smart_shuffle_settings",true,452508,0,1261979],[139,"emit_enhanced_ctx_metadata_in_play_command",false,452508,0,1261979],[112,"enable_lyrics_character_count_fix",true,454839,0,1262423],[283,"is_unmapped_music_videos_section_enabled",true,454928,0,1268376],[173,"unmapped_music_video_deeplink_enabled",true,454928,0,1268376],[47,"crop_unmapped_mv_images",true,454928,0,1268376],[118,"prefetching_enabled",true,455694,0,1262699],[139,"enable_booklist_context_resolve",true,456742,0,1262992],[174,"enable_play_for_lists_with_audiobook_content",true,456742,0,1262992],[11,"auto_transition_downbeat_confidence_threshold",40,457352,0,1263327],[70,"nova_scroll_peek_animation_delay",100,459375,0,1263764],[286,"enable_elements",true,463806,0,1265197],[159,"allow_smart_shuffle_in_jams",true,464890,0,1265458],[159,"jam_education_snackbar_enabled",true,464890,0,1265458],[1,"disable_smart_shuffle_when_in_jam",false,464890,0,1265458],[139,"emit_recommendations_in_play_command",false,464890,0,1265458],[3,"mixing_play_button",true,466630,0,1266036],[280,"is_enabled",true,466630,0,1266036],[87,"kub_adap_on_watch_feed_entrypoint_enabled",true,466729,0,1269965],[87,"kub_adap_on_watch_feed_enabled",true,466729,0,1269965],[87,"kubrick_progressive_on_watch_feed_entrypoint_enabled",true,466730,0,1266917],[42,"progressive_video_request_size_data_kb",1048576,466731,0,1266915],[42,"progressive_video_request_size_allow_modification",false,466731,0,1266915],[87,"kubrick_progressive_on_watch_feed_enabled",true,466731,0,1266915],[87,"kubrick_should_early_load_metadata",true,466731,0,1266915],[87,"kubrick_progressive_on_audiobrowse_enabled",true,466732,0,1266916],[87,"kub_on_wrapped_enabled",true,468480,0,1266920],[87,"kub_adap_on_npv_music_videos_enabled",true,469748,0,1269979],[87,"kub_adap_on_npv_podcasts_enabled",true,469748,0,1269979],[87,"kub_stop_requesting_video_data_on_screen_locked",true,469748,0,1269979],[87,"kub_adap_on_audiobrowse_enabled",true,469776,0,1266923],[12,"is_auth_info_credential_enabled",true,470287,0,1267093],[73,"stp_multiline_max_visible_lines",3,472225,0,1267792],[280,"maximum_number_of_bars",16,473232,0,1268037],[225,"is_instagram_notes_enabled",true,474107,0,1268328],[271,"enable_dai_verification",true,475426,0,1268708],[271,"enable_binary_search",true,475426,0,1268708],[232,"init_retry_jitter_percentage",25,477023,0,1269165],[94,"top_presaved_prereleases_highlight","count",478281,0,1269628],[150,"send_events_in_background",true,479079,0,1269878],[150,"instrument_background_sending",false,479079,0,1269878],[87,"kub_adap_back_buf_playing_ms",60000,479363,0,1269968],[87,"kub_adap_fwd_aud_buf_playing_long_form_ms",300000,479363,0,1269968],[289,"enabled",true,479371,0,1269971],[87,"kub_adap_seg_loader_timer_interval_ms",300,479374,0,1269977],[87,"kub_adap_seg_loader_audio_mode_count",4,479374,0,1269977],[138,"device_discovery_snapshot_minutes_between_updates",5,480459,0,1270330],[73,"new_recents_performance_optimizations_enabled",true,480521,0,1270359]]}';
var SNAPSHOT_LEGACY_JSON = '{"configurationAssignmentId":"eda1a5ae-8ec3-5c5a-3e99-f63210f8c698:2719148","fetchTimeMillis":"1762026796243","policySnapshotId":"317509","values":[[0,"onboarding_page_enabled",true,249059,0,1197166],[1,"enable_age_assurance_restrictions_mv_integration",true,455677,0,1262150],[2,"enable_age_assurance",true,455677,0,1262150],[3,"audio_video_switch_button_show_age_assurance_indicator",true,455677,0,1262150],[4,"use_mdc_for_previews_on_music_subfeed",false,470442,0,1259958],[4,"use_mdc_for_previews_on_podcasts_subfeed",false,470442,0,1259958],[4,"enable_edge_to_edge_video_mdc_in_subfeeds",false,470442,0,1259958],[5,"enable_artist_prominence",false,470442,0,1259958],[4,"use_mdc_for_previews_on_audiobooks_subfeed",false,470442,0,1259958],[4,"enable_standard_mdc_in_subfeeds",false,470442,0,1259958],[4,"use_mdc_for_previews_on_video_subfeed",false,470442,0,1259958],[6,"is_custom_exposure_enabled",true,472113,0,1266321],[7,"is_enabled",true,472113,0,1266321],[6,"is_donation_enabled",false,472113,0,1266321],[8,"episodes_resumption_api",false,473366,0,1267385],[8,"audiobooks_resumption_api",false,473366,0,1267385],[9,"unified_time_left_format",false,473366,0,1267385],[10,"media_prefetcher_segmented_files_enabled",true,476026,0,1268093],[10,"media_prefetcher_feature_watch_feed_window_size",10,476026,0,1268093],[11,"auto_transition_fallback_cuepoint_vocal_cut_threshold",10,478596,0,1268296],[11,"auto_transition_fallback_cuepoint_selection_strategy","First",478596,0,1268296],[1,"play_history_shuffle_scorer_history_track_count",80,482057,0,1270440],[1,"play_history_shuffle_scorer_context_history_track_count",40,482057,0,1270440],[1,"play_history_shuffle_scorer_context_track_count",40,482057,0,1270440],[12,"show_offline_devices_in_core",true,9128,0,33532],[14,"google_assistant_integration_enabled",true,11522,0,329345],[15,"inter_app_protocol_close_connections_on_end_of_stream_events",true,13303,0,1001170],[18,"battery_instrumentation_enabled",false,18011,0,1022058],[18,"battery_instrumentation_report_interval",1800,18011,0,1022058],[19,"spotify_go_access_control_enabled",true,18164,0,35192],[22,"core_liked_songs_subjective_filters",true,22632,0,1043788],[23,"liked_songs_filter_chips_source","subjective",22632,0,1043788],[26,"alexa_account_linking_nudge_duration",30,31783,0,1001798],[26,"alexa_account_linking_nudge_cadence",7,31783,0,1001798],[27,"voice_assistants_enabled",true,31783,0,1001798],[19,"accessory_onboarding_enabled",true,36712,0,1095303],[19,"jabra_elite_interactive_onboarding_enabled",true,36712,0,1095303],[31,"add_observers_on_scroll_only_when_view_appears",true,40111,0,1112346],[33,"video_support",true,44329,0,1115129],[33,"activation_strategy","late_mobius",44329,0,1115129],[31,"fullscreen_picture_in_picture",true,50414,0,1118864],[34,"pip_enabled",true,50414,0,1118864],[31,"picture_in_picture",true,50414,0,1118864],[35,"pip_setting_section_enabled",true,50414,0,1118864],[36,"section_pagination_enabled",true,51390,0,1115046],[29,"is_podcast_video_preview_enabled",true,112112,0,1140542],[43,"show_artist_images",false,112436,0,1146169],[44,"enable_podcast_sponsored_content",true,115694,0,1148107],[45,"image_gallery_enabled",true,123234,0,1152881],[46,"episode_companion_content_enabled",true,123234,0,1152881],[45,"pilot_shows_enabled",true,123234,0,1152881],[45,"rich_content_image_enabled",true,123234,0,1152881],[45,"looping_video_enabled",true,123234,0,1152881],[44,"enable_companion_content",true,123234,0,1152881],[51,"enable_course_reporting",true,156262,0,1165311],[51,"enable_course_lesson_reporting",true,156262,0,1165311],[52,"context_menu_enabled",false,163165,0,1168253],[53,"content_reporting_forms_enabled",false,163165,0,1168253],[54,"ended_state_uses_iteration_count",true,163165,0,1168253],[52,"stream_to_main_enabled",true,163165,0,1168253],[55,"live_message_buffer_periodic_interval_millis",100,163165,0,1168253],[55,"live_message_buffer_initial_interval_millis",100,163165,0,1168253],[55,"coordinator_enabled",true,163165,0,1168253],[55,"live_message_rewind_seconds",180,163165,0,1168253],[31,"livestream_ended_state_uses_iteration_count",false,163165,0,1168253],[55,"demo_mode_enabled",false,163165,0,1168253],[55,"live_message_max_delay_millis",20000,163165,0,1168253],[53,"live_room_npv_enabled",true,163165,0,1168253],[52,"livestream_page_enabled",true,163165,0,1168253],[56,"handle_track_deferred_close_after_stream_resumption",true,180587,0,1174191],[33,"send_ad_opportunity_event",true,180587,0,1174191],[57,"dont_pause_stopping_track",true,180587,0,1174191],[21,"update_all_batch_interval_milliseconds",50,183159,0,1174582],[58,"should_show_polls_feature_in_episode_page",true,197160,0,1179236],[58,"is_enabled_on_npv_for_video_episodes",true,197160,0,1179236],[44,"enable_podcast_poll",true,197160,0,1179236],[61,"enable_comments_card",true,221146,0,1188422],[61,"enable_reordering",true,221146,0,1188422],[62,"preferences_show_comments_category",true,221146,0,1188422],[61,"enable_comments_card_episode_page",true,221146,0,1188422],[44,"enable_podcast_qna",false,221146,0,1188422],[61,"enable_comment_card_cache",true,221146,0,1188422],[66,"header_course_discount_info_hidden",false,249716,0,1190336],[67,"is_personalised_discovery_playlist_heuristic_enabled",true,262223,0,1201490],[68,"npv_is_pre_saved_release_heuristic_enabled",true,262223,0,1201490],[3,"explicit_label",true,288365,0,1176318],[31,"show_cover_art_on_videos",true,288365,0,1176318],[31,"explicit_label",true,288365,0,1176318],[69,"enhance_content_layer",true,288365,0,1176318],[70,"enable_personalised_order_tiebreaker_logic",true,293246,0,1211184],[22,"core_collection_endpoint_logger_enabled",true,305361,0,1216413],[72,"state_update_on_ad_config_loaded",true,311958,0,1218595],[74,"is_plan_overview_v2_enabled",true,312641,0,1218720],[78,"enable_where_to_play",false,326818,0,1215215],[68,"is_npv_scroll_element_migration_enabled",true,327295,0,1222135],[74,"is_plan_details_v2_enabled",true,347197,0,1228195],[73,"complex_audiobook_row_rating_enabled",true,348632,0,1226624],[73,"enable_album_new_releases_signifier",true,350359,0,1226390],[3,"queued_badge",true,351206,0,1227584],[49,"queue_badge",true,351206,0,1227584],[81,"root_page_top_offset_adjustment","small",351446,0,1230403],[4,"ubi_impression_v2_logging_enabled",true,354414,0,1231655],[1,"enable_sillywalk_rules",true,360333,0,1233649],[82,"ubi_impression_v2_logging_enabled",true,365653,0,1232172],[22,"extended_episode_publish_date_indexing",true,369538,0,1236520],[83,"ubi_impression_v2_logging_enabled",true,372583,0,1237645],[73,"complex_playlist_row_descriptors_in_secondary_subtitle",true,376775,0,1237935],[85,"enable_fullscreen_microphone_request",true,381771,0,1240382],[73,"save_actions_first_step_enabled",true,384838,0,1241608],[73,"album_presave_first_step_enabled",true,384838,0,1241608],[85,"enable_voice_improvements",true,385613,0,1241087],[86,"enable_setting_dj_improvements",true,385613,0,1241087],[61,"enable_comment_threads_proto",true,386974,0,1235293],[61,"enable_comment_threads",true,386974,0,1235293],[19,"sony_headphones_onboarding_enabled",true,392340,0,1230664],[88,"enable_simple_cache",true,392340,0,1230664],[92,"clear_cast_devices_when_offline",true,406790,0,1245679],[93,"message_box_permissions_min_days_after_dismissed",14,407137,0,1248323],[94,"is_page_enabled",true,407305,0,1248396],[73,"crossword_section_enabled",true,407517,0,1248351],[73,"more_results_header_after_crossword_flatlist_enabled",true,407517,0,1248351],[95,"ubi_impression_v2_logging_enabled",true,416686,0,1250959],[96,"remove_member_page_enabled",true,419264,0,1250671],[97,"remove_member_page_entry_point_enabled",true,419264,0,1250671],[97,"allocations_enabled",true,419264,0,1250671],[98,"allocation_request_dialog_inline_error_enabled",true,419273,0,1250663],[98,"allocation_request_dialog_enabled",true,419273,0,1250663],[31,"video_first_mode_configuration","space_saver",420730,0,1250249],[99,"video_first_content_type",true,420730,0,1250249],[100,"disable_video_preview",true,420730,0,1250249],[45,"sentence_trimming_enabled",true,426176,0,1252761],[3,"duration_element_ad_detection_enabled",true,426176,0,1252761],[101,"ad_detection_enabled",true,426176,0,1252761],[45,"creator_timestamp_play_enabled",true,426176,0,1252761],[45,"stand_alone_page_ad_detection_enabled",true,426176,0,1252761],[45,"npv_passthrough_enabled",true,426176,0,1252761],[45,"low_precision_check_enabled",true,426176,0,1252761],[102,"is_passthrough_creator_timestamp_enabled",true,426176,0,1252761],[103,"share_link_start_position_resolving_timeout",3000,426176,0,1252761],[104,"ad_detection_enabled",true,426176,0,1252761],[45,"content_layer_migration_enabled",true,426176,0,1252761],[105,"kodiak_enabled",true,426773,0,1253119],[73,"concerts_enabled",true,433113,0,1255774],[107,"enabled",true,436788,0,1257288],[107,"enable_message_reinvent_free_n_p_v_suggestions_upsell",false,436788,0,1257288],[107,"max_account_age_days",65536,436788,0,1257288],[108,"should_animate_with_constraints",true,440223,0,1244405],[109,"onboarding_label_share_sheet_enabled",true,441785,0,1250456],[109,"onboarding_label_side_drawer_enabled",true,441785,0,1250456],[72,"enable_ad_request_metrics",true,442441,0,1259113],[72,"ad_request_metrics_sample_every_n",1,442441,0,1259113],[110,"badge_enabled",true,445157,0,1259760],[111,"perimeter_host_authoriser_enabled",true,445419,0,1259778],[57,"context_player_controls_playback_speed",false,449320,0,1254348],[113,"use_playback_settings_system",false,449320,0,1254348],[1,"enable_shared_global_playback_settings",false,449320,0,1254348],[73,"save_actions_recents_enabled",true,451434,0,1261664],[72,"mark_last_ad_break_time_for_preroll",true,454964,0,1261510],[72,"always_keep_preroll_slot_filled",true,454964,0,1261510],[1,"enable_shuffle_order_event",true,456873,0,1263032],[1,"shuffle_sequence_event_tracks_limit",50,456873,0,1263032],[1,"enable_shuffle_context_event",true,456873,0,1263032],[115,"batched_artwork_loading_enabled",true,460076,0,1264012],[112,"is_lyrics_card_element_enabled",false,460891,0,1231502],[73,"lyrics_match_pretitle_first_step_enabled",true,461895,0,1259942],[73,"lyrics_match_snippet_second_step_enabled",true,461895,0,1259942],[116,"enable_content_playability_filtering",true,462002,0,1264616],[117,"segment_context_loader",true,462645,0,1261934],[121,"unboxing_entry_point",true,464819,0,1265417],[122,"premium_entry_modal",true,464819,0,1265417],[122,"premium_entry_banner",true,464819,0,1265417],[123,"your_premium_benefits_entry_point",true,464819,0,1265417],[124,"enable_reduce_connect_updates",true,465747,0,1265637],[104,"now_playing_chapters_card_element_migration_enabled",true,466078,0,1265683],[126,"use_new_playback_controller",true,469190,0,1257606],[73,"element_api_second_step_enabled",true,469987,0,1266976],[73,"element_api_first_step_enabled",true,470011,0,1266972],[73,"venues_enabled",true,470397,0,1266687],[127,"enable_invites_learn_more_sheet",true,472242,0,1267440],[128,"enable_host_approval_flow",true,472242,0,1267440],[129,"enable_pending_request_sheet",true,472242,0,1267440],[130,"is_waiting_host_approval_hat_enabled",true,472242,0,1267440],[131,"enable_cancel_join_jam_request_sheet",true,472242,0,1267440],[132,"enable_phone_speaker_host_approval",true,472242,0,1267440],[133,"enable_host_approval_loop",true,472242,0,1267440],[134,"enable_host_approval_flow",true,472242,0,1267440],[132,"enable_host_approval_flow",true,472242,0,1267440],[135,"core_include_your_episodes",true,473030,0,1267397],[136,"core_predefined_playlist_for_ye",true,473030,0,1267397],[137,"load_episodes_using_list_platform_enabled",true,473239,0,1267842],[138,"enable_page_api_for_new_picker",true,473445,0,1268063],[139,"playlist_sync_events_logging_level","Error",473946,0,1268265],[85,"is_interactivity_allowed_for_es_mx",true,474223,0,1267345],[140,"interactivity_container_entrypoint","tap",474223,0,1267345],[141,"feature_enabled",true,474382,0,1268402],[138,"remove_secondary_audio_should_be_silenced_hint",true,476086,0,1268321],[143,"enable_concert_feed_view",false,476455,0,1267924],[143,"enable_live_events_page",false,476455,0,1267924],[50,"referrals_entrypoint_section_enabled",false,478979,0,1269842],[29,"is_track_uri_to_facebook_stories_enabled",true,479060,0,1268937],[103,"bitrate_downgrade_non_lossless",false,479596,0,1270022],[103,"bitrate_downgrade","AudioBufferSize",479596,0,1270022],[103,"darkload_dowgrading",false,479596,0,1270022],[103,"min_buffer_for_buffer_monitoring_to_start",2000,479596,0,1270022],[103,"bitrate_downgrade_target_bitrate",320000,479596,0,1270022],[103,"send_midtrack_downgrade_event",true,479596,0,1270022],[103,"critical_buffer_threshold_for_bitrate_downgrade",1500,479596,0,1270022],[146,"send_uct_streamed_decision",true,32124,0,1086253],[24,"button_color_dummy_property","Blue",32290,0,1086624],[103,"allow_fades_longer_than_duration",true,33287,0,1090339],[151,"show_your_dj_nudge",true,35518,0,1136326],[31,"live_room_mode_enabled",true,38418,0,1111070],[53,"upsell_card_enabled",true,38428,0,1111086],[157,"audio_index_max_batch",512,47578,0,1181294],[157,"audio_index_job_delay_seconds",31,47578,0,1181294],[157,"audio_index_batch_period_seconds",31,47578,0,1181294],[158,"enable_data_concerns_settings",true,59826,0,1123869],[19,"use_quickstart_pivot_for_tap",true,72551,0,1171010],[19,"recommendation_instead_of_resume",true,72565,0,1130686],[19,"spotify_tap_backend_service_enabled",true,72567,0,1130688],[33,"fetch_cold_start_preroll_ad",true,74820,0,1162495],[162,"enable_podcast_inter_episode_cold_start_preroll",true,74820,0,1162495],[132,"nearby_session_invitation_dismiss_sheet_interval",300,85653,0,1136361],[130,"enable_group_session_attachment",true,85653,0,1136361],[165,"hide_social_listening_info_from_connect_npb",true,85653,0,1136361],[166,"feature_enabled",true,91115,0,1138195],[75,"subtitles_autogenerated_override_enabled",true,91266,0,1138278],[21,"update_all_batch_size",750,97496,0,1140515],[169,"npv_card_enabled",true,99990,0,1141514],[31,"scroll_background_dark_color",true,99990,0,1141514],[104,"now_playing_chapter_card_enabled",true,106044,0,1143857],[171,"use_cached_categorizer",true,116407,0,1148491],[173,"disable_blocked_content_for_gen_alpha",true,121964,0,1166232],[174,"decrease_pl_data_loader_update_interval_enabled",true,134424,0,1232175],[29,"is_sticker_width_backend_driven",true,153109,0,1165013],[1,"enable_licensor_content_filtering",true,156348,0,1166233],[178,"enable_broadcasting",true,165408,0,1169021],[179,"enabled_courses_postfix_on_podcast_filter",true,166577,0,1260910],[66,"course_page_enabled",true,166577,0,1260910],[66,"materials_tab_hidden",false,166577,0,1260910],[180,"course_upsell_endpoints_web_host","production",166577,0,1260910],[66,"course_info_card_materials_row_hidden",false,166577,0,1260910],[66,"is_watch_feed_entity_explorer_hidden",false,166577,0,1260910],[66,"is_play_button_locked_badge_hidden",false,166577,0,1260910],[44,"enable_lesson_specifics",true,166577,0,1260910],[66,"is_header_price_hidden",true,166577,0,1260910],[66,"course_loadable_endpoints_web_host","production",166577,0,1260910],[181,"enable_lesson_episode_routing",true,166577,0,1260910],[182,"upsell_presenter_enabled",true,166577,0,1260910],[183,"is_course_specifics_extension_enabled",true,166577,0,1260910],[184,"is_lesson_specifics_extension_enabled",true,166577,0,1260910],[185,"enable_subfeed_instrumentation",true,168583,0,1170178],[187,"quickstart_uri_supported",true,170715,0,1213135],[189,"default_list_fallback",true,173776,0,1172273],[190,"music_videos_enabled",true,176240,0,1173139],[44,"enable_audio_associations",true,176240,0,1173139],[44,"enable_video_associations",true,176240,0,1173139],[191,"ios_track_integration_enabled",true,183407,0,1198343],[191,"ios_liked_songs_integration_enabled",true,183407,0,1198343],[191,"ios_artist_integration_enabled",true,183407,0,1198343],[192,"playlist_integration_enabled",true,183407,0,1198343],[191,"ios_your_library_integration_enabled",true,183407,0,1198343],[192,"album_integration_enabled",true,183407,0,1198343],[193,"open_new_available_plans_page",true,184034,0,1175929],[194,"is_page_enabled",true,184034,0,1175929],[196,"bluetooth_logger_enabled",true,187359,0,1177185],[147,"facebook_limited_login_enabled",true,193788,0,1179374],[198,"should_enable_scalable_layout",true,201591,0,1182044],[169,"npv_card_enabled_on_ipad",true,201591,0,1182044],[199,"is_ipad_redesign_enabled",true,201591,0,1182044],[202,"sharing_enabled",true,204702,0,1183682],[203,"bluetooth_scanning_timeout",1200,205277,0,1183203],[206,"enable_discovery_v2",true,206783,0,1183725],[207,"show_episode_description_card",true,208997,0,1184480],[212,"show_page_carousel_enabled",true,231797,0,1191855],[173,"override_default_artist_playback_to_linear_enabled",true,244522,0,1195640],[173,"double_state_resume_enabled",true,244522,0,1195640],[215,"is_enabled",true,244522,0,1195640],[209,"core_update_pub_date_index_on_list_update",true,250436,0,1202820],[217,"euterpe_menu_option_position",1,252960,0,1264987],[179,"enable_euterpe_tooltip",true,252960,0,1264987],[218,"onboarding_elegible_device_types","speaker_and_car",259615,0,1200563],[219,"euterpe_onboarding_screen_enabled",true,262231,0,1201496],[220,"max_playlist_size",2000,265437,0,1202470],[199,"is_affinity_heuristic_enabled",true,267231,0,1203045],[199,"is_following_heuristic_enabled",true,267231,0,1203045],[221,"is_privacy_and_social_page_enabled",true,267375,0,1203090],[222,"lasertag_experiment_dummy",false,273692,0,1204931],[221,"is_content_personalization_page_enabled",true,279391,0,1206801],[76,"gated_entity_extension_enabled",true,283313,0,1208275],[76,"gated_content_badge_episode_header_enabled",true,283313,0,1208275],[76,"gated_content_badge_playlist_row_enabled",true,283313,0,1208275],[76,"npv_scroll_card_enabled",true,283313,0,1208275],[76,"gated_content_banner_episode_enabled",true,283313,0,1208275],[223,"enable_gated_entity_extension_your_episode",true,283313,0,1208275],[76,"gated_content_banner_show_enabled",true,283316,0,1208278],[4,"stale_response_policy","stale_while_revalidate",290635,0,1210758],[218,"enable_ask_permission_when_user_join_as_participant",true,291822,0,1211181],[226,"should_navigate_to_share_page",true,294272,0,1212049],[227,"time_stretcher_engine","Finer",298491,0,1213630],[198,"music_npv_leavebehinds_enabled",true,300976,0,1214654],[228,"is_profile_completion_sheet_enabled",true,301533,0,1214849],[12,"block_installations_to_lg_tvs_with_dash",true,302480,0,1215193],[221,"is_apps_and_devices_page_enabled",true,304019,0,1215897],[231,"wrapped_routing_destination","wrapped_native",311529,0,1270150],[221,"is_account_page_enabled",true,315933,0,1219680],[232,"init_retry_amount",13,325718,0,1222861],[48,"npv_card_autoscroll_enabled",true,332775,0,1224900],[220,"enable_chip_view",false,340530,0,1227294],[174,"enable_artwork_tap_to_edit",false,340952,0,1227370],[234,"entry_point_in_edit_playlist_enabled",true,340952,0,1227370],[234,"enabled",true,340952,0,1227370],[234,"navigate_to_edit_playlist_cover_art_page",true,340952,0,1227370],[179,"audiobook_finished_filter_enabled",true,343178,0,1228036],[179,"audiobook_finished_icon_enabled",true,343178,0,1228036],[179,"cached_files_curation_enabled",true,351067,0,1230610],[239,"enabled",true,351067,0,1230610],[179,"cached_files_enabled",true,351067,0,1230610],[239,"enable_smart_sorting",true,351067,0,1230610],[239,"home_entry_point","promo",351067,0,1230610],[239,"enable_remove_track_context_menu_action",true,351067,0,1230610],[239,"home_entry_point_minimum_number_of_tracks",5,351067,0,1230610],[239,"min_number_of_tracks",5,351067,0,1230610],[239,"content_tag_filtering_max_tags",15,351067,0,1230610],[239,"enable_curation",true,351067,0,1230610],[170,"offline_playable_cache_curation_enabled",true,351067,0,1230610],[218,"enable_settings_bluetooth_entry_point",true,353837,0,1231514],[243,"is_social_radar_scanner_enabled",true,360286,0,1233670],[244,"social_radar_v2_enabled",true,360286,0,1233670],[241,"enable_receiving",true,360286,0,1233670],[132,"nearby_session_dismiss_invite_when_session_disappears",true,360286,0,1233670],[242,"sending_enabled",true,360286,0,1233670],[132,"show_nearby_jam_nudge",true,360286,0,1233670],[132,"nearby_jam_nudge_count",5,360286,0,1233670],[245,"episode_screenshot_sharing_enabled",true,360570,0,1233762],[221,"is_connectivity_page_enabled",true,361755,0,1234121],[12,"cast_minimum_ms_to_abort_by_transfer_to_same_device",10000,364962,0,1235115],[72,"prevent_duplicate_ad_requests_for_slot",false,369231,0,1236406],[246,"filter_textfield_treshold",6,373462,0,1237931],[246,"sectioned_add_to_playlist_dialog_enabled",true,373462,0,1237931],[246,"disable_add_to_playlist_pagination",true,373462,0,1237931],[247,"enable_connect_backend_sync",true,381013,0,1240299],[173,"exclude_liked_releases_from_liked_songs",true,382465,0,1240885],[22,"fetch_id_trait_for_artists",true,388694,0,1242727],[251,"enable_public_playlists_setting",true,391470,0,1243595],[251,"enable_playlists_appear_on_your_profile_setting",true,391470,0,1243595],[170,"curation_for_videos_enabled",true,392863,0,1244001],[159,"smart_shuffle_allowed_setting_enabled",true,396125,0,1245213],[12,"enable_lg_remote_installation",true,399410,0,1246122],[165,"enable_app_install_dialogs_and_states",true,399410,0,1246122],[255,"default_track_consumption_experience_trait_enabled",true,402766,0,1247056],[256,"force_navigation_after_playlist_header_image_change_enabled",true,408182,0,1248652],[258,"autoplay_enabled",true,409824,0,1249156],[258,"show_all_enabled",true,409824,0,1249156],[68,"is_enabled_on_ipad",true,410149,0,1249243],[28,"car_mode_support_enabled",true,412954,0,1250220],[29,"entity_sticker_width_percentage",68,413646,0,1250359],[15,"inter_app_protocol_close_socket_on_connection_handler_disconnect","None",413848,0,1250418],[262,"snooze_flow_enabled",true,414837,0,1250718],[263,"is_enabled",false,415642,0,1250933],[263,"respect_auto_adjust",true,415642,0,1250933],[179,"multi_line_title_for_a11n_enabled",true,417872,0,1251642],[66,"is_course_review_enabled",true,419120,0,1252099],[66,"is_course_review_prompting_enabled",true,419120,0,1252099],[132,"nearby_session_allow_inactive",true,419444,0,1252194],[178,"audio_route_speaker_workaround",true,419444,0,1252194],[264,"prerelease_card_enabled",true,419452,0,1252196],[265,"is_account_settings_entry_point_enabled",true,419697,0,1259594],[193,"premium_referrals_settings_item_enabled",true,424441,0,1266938],[247,"enable_new_refresh_event_source",true,424611,0,1253809],[267,"feature_enabled",true,425613,0,1264405],[268,"consumption_tracking_add_ons_redesign",true,425613,0,1264405],[193,"premium_plans_entry_point_row_enabled",true,425613,0,1264405],[269,"is_page_enabled",true,425613,0,1264405],[268,"use_new_consumption_tracking_layout_backend",true,425613,0,1264405],[194,"addons_enabled",true,425613,0,1264405],[270,"is_page_enabled",true,425613,0,1264405],[11,"max_auto_transition_length_seconds",29,426866,0,1255664],[274,"graduation_chip_enabled",true,426930,0,1254551],[274,"nested_chips_section_enabled",true,426930,0,1254551],[170,"shelf_remove_from_collection_enabled",true,426935,0,1254557],[170,"first_save_sheet_enabled",true,426935,0,1254557],[265,"age_specific_bottom_sheet_copy_enabled",true,427498,0,1259595],[276,"enable_compact_header",true,428781,0,1255067],[277,"compact_empty_state_enabled",true,428781,0,1255067],[189,"tab_configuration","CreateRight",430387,0,1255537],[85,"enable_npv_scroll_card",true,430982,0,1255701],[85,"enable_npv_scroll_card_animation",true,430982,0,1255701],[278,"enable_dj_feedback",true,430982,0,1255701],[253,"enable_audiobooks",true,432459,0,1256122],[71,"enable_ecm_core_kit_secondary_button_migration",true,437768,0,1257730],[225,"instagram_notes_expiration_date",1755628800,438522,0,1257951],[222,"comscore_enabled",true,440601,0,1258556],[109,"campfire_feature_enabled",true,441784,0,1261004],[109,"enable_soft_crash_when_link_dispatcher_unresponsive",true,441784,0,1261004],[109,"nudge_retrieval_feature_enabled",true,441784,0,1261004],[279,"is_magic_link_enabled",true,441784,0,1261004],[109,"copy_free_text_message_enabled",true,444707,0,1259696],[77,"ubi_impression_v2_enabled",true,445374,0,1259952],[280,"available_styles_version",3,446006,0,1265694],[109,"group_chats_enabled",false,449097,0,1261003],[62,"preferences_use_v8_api",true,449097,0,1261003],[279,"is_redirect_enabled",true,449097,0,1261003],[124,"enable_self_token_filtering",true,450658,0,1261420],[281,"swift_service_enabled",true,450771,0,1261463],[4,"condensed_home_shortcuts_enabled",true,451466,0,1261719],[260,"is_active_based_on_session_attribute",true,452508,0,1261979],[159,"control_smart_shuffle_via_player_options",true,452508,0,1261979],[215,"write_to_centralized_shuffle_state",true,452508,0,1261979],[159,"migrate_to_centralized_shuffle_state",true,452508,0,1261979],[159,"write_to_centralized_shuffle_state",true,452508,0,1261979],[159,"read_from_centralized_shuffle_state",true,452508,0,1261979],[179,"your_library_pro_enabled",true,455829,0,1262721],[284,"core_activate_tags_backend_client",true,455829,0,1262721],[174,"allow_playing_items_with_no_available_play_state",true,456742,0,1262992],[285,"enable_play_audiobook_in_list_context",true,456742,0,1262992],[179,"album_release_date_sort_order",true,459851,0,1263954],[179,"album_new_release_icon",true,459851,0,1263954],[4,"recents_shelf_synchronize_strategy_enabled",true,462182,0,1264838],[137,"disable_store",true,462750,0,1264982],[21,"use_per_context_metadata_handling",true,463068,0,1265033],[136,"core_your_library_decorate_mats",true,466630,0,1266036],[103,"dynamic_switch_to_mixer_enabled",true,466630,0,1266036],[12,"supports_automix",true,466630,0,1266036],[139,"should_offline_mix_state",true,466630,0,1266036],[227,"enable_time_stretcher_advanced",true,466630,0,1266036],[280,"allow_edit_page_for_any_user",true,466632,0,1266038],[87,"kubrick_buffer_configuration_minimum_duration_to_start_ms",1000,466731,0,1266915],[87,"kubrick_buffer_configuration_progressive_initial_request_size_in_bytes",100000,466731,0,1266915],[87,"kubrick_buffer_configuration_forward_buffer_while_paused_ms",2000,466731,0,1266915],[87,"kubrick_buffer_configuration_minimum_threshold_ms",2000,466731,0,1266915],[87,"kubrick_buffer_configuration_forward_buffer_while_playing_ms",4000,466731,0,1266915],[143,"enable_beta_venue_section_tag",true,467198,0,1266244],[33,"podcast_use_executor",false,467895,0,1266421],[163,"ubiquity_sleep_timer",true,471271,0,1267458],[280,"duplicate_mix_experience_for_non_owners_enabled",true,473228,0,1268034],[280,"duplicate_mix_experience_for_non_owners_context_menu_action_enabled",true,473230,0,1268036],[24,"example_boolean",false,473253,0,1268047],[87,"kub_temp_transition_on_foreground_when_paused",false,474847,0,1269163],[67,"should_use_elements_for_nova_scroll",true,475235,0,1268662],[109,"remove_suggested_user_enabled",true,476089,0,1268908],[223,"enable_fetch_tracks_on_list_endpoint_data_loader",false,476910,0,1269115],[223,"enable_streamtracklist_on_list_endpoint_data_loader",false,476910,0,1269115],[232,"init_retry_initial_interval",1000,477023,0,1269165],[287,"enable_deeplink_flow",false,477138,0,1269210],[228,"jam_deeplink_handler_enabled",true,477138,0,1269210],[159,"liked_songs_count_on_list_endpoint_data_loader_enabled",false,477581,0,1269383],[47,"clear_now_playing_info_when_connect_lockscreen_control_disabled",true,477684,0,1269429],[288,"track_time_cap_migration_enabled",true,477790,0,1269459],[4,"interactive_entrypoint_beta_tag_enabled",true,477803,0,1269465],[209,"show_write_hook_use_new_write_hook_methods",true,477926,0,1269493],[22,"episode_publish_date_index_write_hook_use_new_write_hook_methods",true,477929,0,1269494],[73,"recents_gen_alpha_safety_filtering_enabled",true,478474,0,1269735],[87,"kub_adap_bw_estimator_slow_ramp_up_multiplier",50,479378,0,1269978],[87,"kub_adap_bw_estimator_fast_ramp_down_multiplier",100,479378,0,1269978],[87,"kub_adap_bw_estimator_slow_ramp_down_multiplier",35,479378,0,1269978],[138,"enable_new_device_picker_ubi",true,480458,0,1270329],[138,"enable_device_discovery_snapshot",true,480459,0,1270330],[124,"enable_range_metadata_for_token_resolution",true,481368,0,1270711],[241,"enable_extended_range",true,481368,0,1270711],[242,"extended_range_enabled",true,481368,0,1270711]]}';
var SNAPSHOT_V9176_JSON = '{"configurationAssignmentId":"1bf92045-dc28-0fd6-41b4-f465a2707f7f:2713372","fetchTimeMillis":"1787434872654","policySnapshotId":"494674","values":[[24,"button_color_dummy_property","White",534467,0,10003178],[147,"aa_test_property",true,639883,0,10055786],[194,"narwhal_enabled_br",true,654689,0,1318465],[194,"narwhal_enabled",true,654885,0,1319181],[271,"download_time_hashing_mode","Off",660968,0,1320587],[5,"sync_progress_fetch",true,666973,0,1314974],[4,"use_resumption_platform_for_progress_tracking",true,666973,0,1314974],[290,"referrals_jam_queue_enabled",true,670488,0,1322904],[1,"enable_skip_finished_episodes",true,679341,0,1322946],[291,"skip_finished_episodes_enabled",true,679341,0,1322946],[292,"enable_skip_finished_episodes",true,679341,0,1322946],[293,"video_ad_card_click_behavior","expandFullVideo",682247,0,1325853],[73,"list_content_runtime_step_2_enabled",true,682631,0,1322636],[73,"use_mdc_carousel",true,682631,0,1322636],[14,"google_assistant_integration_enabled",true,11522,0,329347],[70,"send_performance_data_enabled",true,223036,0,1189140],[139,"playlist_sync_events_logging_level","Disabled",473946,0,1268267],[225,"is_whatsapp_status_canvas_sharing_enabled",true,482135,0,1266879],[225,"is_whatsapp_status_enabled",true,482135,0,1266879],[29,"is_whatsapp_status_audio_preview_entity_uri_enabled",true,482135,0,1266879],[294,"plan_member_invite_v2_enabled",true,486479,0,1272416],[121,"unboxing_entry_point",true,486834,0,1272069],[123,"your_premium_benefits_entry_point",true,486834,0,1272069],[73,"social_proof_plays_in_search_enabled",true,488729,0,1267069],[29,"is_facebook_feed_music_attachment_enabled",true,490622,0,1270349],[29,"is_facebook_stories_music_attachment_enabled",true,490626,0,1270353],[29,"is_whatsapp_status_music_attachment_enabled",true,490628,0,1270357],[179,"import_your_music_entry_point_enabled",true,491188,0,1272912],[295,"is_edit_starting_point_enabled",false,492965,0,1274554],[31,"demogorgon_easter_egg",true,494408,0,1274398],[74,"plan_verification_entry_enabled",true,494434,0,1266101],[283,"ubi_impression_v2_logging_enabled_releases_page",true,496021,0,1274322],[296,"magpie_playlist_enabled",true,497541,0,1273481],[296,"reasoning_enabled",true,497541,0,1273481],[31,"podcast_video_captions_button_enabled",true,499480,0,1275709],[10,"media_prefetcher_feature_watch_feed_segmented_files_enabled","Enabled",506040,0,1278600],[10,"media_prefetcher_feature_watch_feed_window_size",6,506040,0,1278600],[10,"media_prefetcher_feature_watch_feed_progressive_files_enabled","Enabled",506040,0,1278600],[10,"media_prefetcher_stop_obsolete_downloads",true,506040,0,1278600],[72,"mark_last_ad_break_time_for_preroll",true,511324,0,1276940],[297,"is_trigger_enabled",true,519801,0,1282548],[298,"enable_max_speed_kubrick",true,521419,0,1283540],[73,"prompted_playlist_merchandizing_enabled",true,524716,0,1284435],[31,"sanremo_easter_egg_enabled",true,539129,0,1281583],[112,"lyrics_offline_enabled",true,544676,0,1288656],[21,"best_effort_plugin_resources",true,544676,0,1288656],[299,"show_onboarding_from_side_drawer",true,546516,0,1290537],[12,"enable_local_device_reporting",true,547339,0,1290786],[73,"s2p_byline_kind","made_from_search",550192,0,1291314],[300,"next_previous_buttons_enabled",true,552401,0,1291662],[301,"agent_card_enabled",true,552401,0,1291662],[300,"card_streaming_text_animation_enabled",false,552401,0,1291662],[31,"video_subtitles_options",true,558757,0,1291895],[31,"star_easter_egg",true,571944,0,1290777],[194,"experiment_first_card_disable",true,574308,0,1282020],[302,"write_video_settings_vary_header",true,575171,0,1292461],[302,"validate_video_settings_vary_header",true,575171,0,1292461],[1,"watchability_require_video_disabled_flag",true,575171,0,1292461],[4,"reload_on_video_settings_changed",true,575171,0,1292461],[1,"enable_watchability_rule",true,575171,0,1292461],[12,"force_connect_for_tap_devices",true,575736,0,1292592],[3,"signals_only_audio_video_switch",true,577208,0,1298494],[1,"enable_video_podcast_switch",true,577208,0,1298494],[3,"enable_connect_bottom_sheet",true,577208,0,1298494],[31,"video_podcast_signals_mode_resolution",true,577208,0,1298494],[69,"signals_content_layer_resolution",true,577208,0,1298494],[303,"signals_video_podcasts_enabled",true,577208,0,1298494],[31,"vertical_video_shows_format_disabled",false,579572,0,1298863],[29,"is_on_platform_local_share_preview_enabled",true,579625,0,1291971],[1,"enable_video_persistence_model","Baseline",581282,0,1299635],[1,"video_persistence_use_legacy_baseline",false,581282,0,1299635],[155,"canvas_use_sample_buffer_player",true,587700,0,1300629],[31,"luma_easter_egg",true,590857,0,1290781],[3,"enable_video_disabled_by_policy",true,590905,0,1300879],[304,"enable_member_video_settings_management",true,590905,0,1300879],[97,"enable_member_video_settings_management",true,590905,0,1300879],[109,"mute_dm_feature_enabled",true,593238,0,1301008],[109,"shareable_card_add_to_queue_button_enabled",true,593685,0,1299394],[305,"enable_banner_dismiss",true,594378,0,1301263],[109,"chat_profile_entry_point_enabled",true,594837,0,1302684],[109,"chat_profile_entry_point_trusted_only_enabled",true,594837,0,1302684],[306,"is_playback_attribution_enabled",true,597326,0,1303368],[1,"enable_managed_accounts_video_restriction",true,597557,0,1295378],[271,"convert_user_time_with_boundary_enhancement",true,599711,0,1304155],[57,"ad_detection_error_on_failure",true,599711,0,1304155],[271,"validate_user_time_conversion",true,599711,0,1304155],[31,"video_first_mode_configuration","space_saver",600179,0,1304320],[31,"video_in_miniplayer",true,600179,0,1304320],[31,"miniplayer_transition_animations",true,600179,0,1304320],[31,"action_shift_dismiss_transition_gesture",false,600179,0,1304320],[31,"expand_sticky_header_on_tap",true,600179,0,1304320],[31,"toggle_action_shift_collapsed_state_cta",true,600179,0,1304320],[31,"default_video_npv_collapsed_state","sticky_header",600179,0,1304320],[307,"follow_context_menu_item_enabled",true,600566,0,1304396],[264,"use_mdc_carousel",true,600573,0,1299725],[264,"multiplayer_enabled",true,600573,0,1299725],[308,"use_kids_view_get_children",true,601913,0,1304597],[109,"chat_lyrics_sticker_request_enabled",true,603852,0,1304151],[73,"autocomplete_row_performance_update_enabled",true,605778,0,1305285],[73,"autocomplete_improvement_tap_ahead_button_enabled",true,605778,0,1305285],[309,"enable_notification_nudges_on_side_drawer",true,606218,0,1305155],[309,"notification_nudges_variant","direct",606218,0,1305155],[309,"enable_notification_nudges_on_chat_page",true,606218,0,1305155],[309,"max_action_count",0,606218,0,1305155],[309,"enable_notification_nudges_on_chat_list",true,606218,0,1305155],[309,"disable_non_essential_push_on_nudge_interaction",false,606218,0,1305155],[309,"confirmation_snackbar_time_window_seconds",180,606218,0,1305155],[309,"enable_dismiss_button_on_nudge",true,606218,0,1305155],[309,"nudge_storage_version",3,606218,0,1305155],[309,"max_dismiss_count",10,606218,0,1305155],[310,"enable_early_audio_session_activation",true,607912,0,1306311],[3,"npb_promotional_content_label",true,613478,0,1304792],[99,"promotional_content_label",true,613478,0,1304792],[266,"promotional_content_label",true,613478,0,1304792],[49,"npb_track_info_element",true,613478,0,1304792],[31,"disable_paid_promotion_snackbar",true,613478,0,1304792],[49,"disable_dsa_sponsored_hat",true,613478,0,1304792],[45,"promotional_content_label_enabled",true,613478,0,1304792],[49,"connect_promotional_content_label",true,613478,0,1304792],[47,"reset_artwork_on_track_change_enabled",true,615174,0,1307432],[47,"static_artwork_switch_to_latest_enabled",true,615174,0,1307432],[47,"force_update_workaround",true,615174,0,1307432],[296,"overdue_refresh_enabled",true,619772,0,1303427],[73,"new_recent_filter_enabled",true,620896,0,1309694],[10,"media_prefetcher_video_key_prefetch_enabled",false,626328,0,1311121],[311,"entity_type_lyrics_stickers_enabled",true,628135,0,1306471],[109,"chat_sticker_entry_point_enabled",true,628135,0,1306471],[109,"lyrics_sticker_suggestions_enabled",true,628135,0,1306471],[109,"receipt_sending_enabled",true,629400,0,1311169],[109,"playing_receipt_indicator_enabled",true,629400,0,1311169],[109,"played_receipt_episode_threshold_seconds",30,629400,0,1311169],[109,"played_receipt_track_threshold_seconds",3,629400,0,1311169],[109,"receipt_indicator_enabled",true,629400,0,1311169],[109,"per_chat_receipt_settings_enabled",true,629400,0,1311169],[109,"receipt_settings_enabled",true,629400,0,1311169],[109,"played_receipt_tracking_enabled",true,629400,0,1311169],[73,"cross_content_section_enabled",true,630668,0,1312111],[136,"core_your_library_max_pinned_items",20,631132,0,1311800],[103,"ad_detection_failure_timeout",4000,631590,0,1312485],[271,"enable_mapping_readjustment",true,631590,0,1312485],[109,"autoplay_receipt_enabled",true,633568,0,1313157],[312,"enable_task_event_logging",true,633901,0,1310166],[313,"clear_stale_bookmark_on_download",true,633901,0,1310166],[312,"enable_continued_processing_task",true,633901,0,1310166],[312,"enable_task_event_telemetry_logging",true,633901,0,1310166],[37,"enable_v2_ubi_impressions",true,633958,0,1310325],[314,"enable_enhanced_share_card",true,634457,0,1312891],[112,"enhanced_share_card_enabled",true,634457,0,1312891],[307,"follow_back_button_enabled",true,634504,0,1313114],[1,"enable_age_assurance_restrictions_unmapped_video",true,634769,0,1286028],[265,"unmapped_music_video_play_interceptor_enabled",true,634769,0,1286028],[264,"age_assurance_verification_enabled",true,634769,0,1286028],[315,"age_assurance_check_enabled",true,634769,0,1286028],[73,"track_video_age_assurance_permissions_api_enabled",true,634769,0,1286028],[283,"is_age_assurance_verification_enabled",true,634769,0,1286028],[1,"enable_age_assurance_filter_unmapped_video",true,634769,0,1286028],[45,"companion_content_full_width_enabled",true,634895,0,1309403],[73,"podcast_video_age_assurance_permissions_api_enabled",true,636212,0,1310510],[316,"create_playlist_button_enabled",true,636289,0,1311018],[317,"settings_enabled",true,636828,0,1313933],[318,"entity_page_enabled",true,636828,0,1313933],[319,"foreground_refresh_frequency","hours6",636828,0,1313933],[47,"use_local_info_dict_source",true,637246,0,1314070],[12,"enable_group_data_enrichment",true,637530,0,1314050],[320,"enable_swift_ads_base_registry",true,638952,0,1314531],[109,"view_in_chat_context_menu_option_enabled",true,639155,0,1308887],[321,"exit_announcements_enabled",false,639732,0,1314717],[158,"enable_messaging",true,639732,0,1314717],[322,"event_logging_enabled",true,639732,0,1314717],[158,"dynamic_data_saver_stream_quality",true,639732,0,1314717],[323,"show_data_saver_multiple_choice_item",true,639732,0,1314717],[322,"enabled",true,639732,0,1314717],[321,"announcement_cooldown_minutes",20160,639732,0,1314717],[111,"traffic_event_enabled",true,639732,0,1314717],[111,"speed_test_sample_rate_percent",0,639732,0,1314717],[322,"messaging_enabled",true,639732,0,1314717],[111,"connection_quality_min_p90_sample_count",3,639732,0,1314717],[158,"enable_local_override",true,639732,0,1314717],[111,"speed_test_url_variant",0,639732,0,1314717],[111,"request_bucketing_interval",15,639732,0,1314717],[111,"connection_quality_report_enabled",true,639732,0,1314717],[111,"connection_quality_poor_latency_threshold_ms",400,639732,0,1314717],[324,"show_quick_access_settings_in_settings",true,639732,0,1314717],[95,"condensed_browse_enabled",true,640634,0,1314985],[325,"regular_member_sub_account_details_page_enabled",true,641828,0,1309605],[111,"use_generic_websocket",true,644525,0,1316351],[326,"use_generic_websocket",true,644525,0,1316351],[12,"use_generic_lg_websocket",true,644528,0,1316355],[256,"chip_animation_trigger","always",645249,0,1316535],[256,"enable_animation_for_all_sets",true,645249,0,1316535],[138,"enable_device_picker_collection_view",true,646392,0,1316359],[254,"use_millisecond_resume_precision",true,647363,0,1316842],[99,"is_lyrics_cover_art_refactor_enabled",true,649873,0,1309668],[271,"use_ad_placements_beta",false,650454,0,1317947],[73,"verified_shows_enabled",true,652747,0,1318656],[137,"verified_badge_row_enabled",true,652747,0,1318656],[109,"is_group_reporting_enabled",true,653073,0,1318766],[109,"group_naming_enabled",true,653073,0,1318766],[10,"sliding_window_audio_min_window_size_non_metered",2,654573,0,1318644],[10,"sliding_window_audio_window_size_increment_non_metered",2,654573,0,1318644],[327,"is_npb_app_root_layout_migration_on_mobile_enabled",true,654614,0,10068646],[87,"av1_priority",2,654728,0,1319189],[87,"codec_priority_enabled",true,654728,0,1319189],[147,"email_passwordless_login_enabled",true,655668,0,10091562],[106,"is_related_audio_data_element_enabled",true,656977,0,1319430],[328,"is_data_element_migration_enabled",true,656977,0,1319430],[329,"is_biography_element_data_element_enabled",true,656977,0,1319430],[225,"threads_expiration_date",1787386720,656993,0,1319610],[225,"is_threads_enabled",true,656993,0,1319610],[73,"enable_track_version_grouping",true,657725,0,1316405],[330,"pills_encore_ui_enabled",true,660705,0,1319510],[283,"is_artist_v4_fallback_disabled",true,664951,0,1321699],[31,"ariana_petal_play_button_easter_egg",true,665132,0,1321669],[31,"harry_potter_play_button_surround_easter_egg",true,665138,0,1321674],[49,"hold_and_drag_to_resize",false,665652,0,1317454],[49,"add_button",false,665652,0,1317454],[331,"larger_npb_video_setting",false,665652,0,1317454],[331,"larger_npb_video_by_default",false,665652,0,1317454],[49,"npb_video_edge_to_edge",false,665652,0,1317454],[332,"is_video_track_row_enabled",true,666589,0,1320546],[280,"transition_preview_in_messaging_enabled",true,666707,0,1311665],[333,"share_button_in_transition_edit_sheet_enabled",true,666707,0,1311665],[280,"hide_npb_on_shared_transition_preview_enabled",true,666707,0,1311665],[293,"resume_termination_enabled",true,667377,0,1320995],[334,"skip_forward_summary_row_enabled",true,667462,0,1322271],[3,"skip_to_next_chapter_enabled",true,667462,0,1322271],[47,"skip_to_next_chapter_enabled",true,667462,0,1322271],[335,"is_data_element_migration_enabled",true,668211,0,1319650],[336,"is_data_element_migration_enabled",true,668216,0,1319662],[337,"is_data_element_migration_enabled",true,668221,0,1319670],[338,"performance_tweaks_enabled",true,668386,0,1320499],[338,"header_element_enabled",true,668386,0,1320499],[10,"media_prefetcher_feature_home_feed_progressive_files_enabled","Disabled",670181,0,1322875],[4,"media_prefetch_enabled",false,670181,0,1322875],[10,"media_prefetcher_feature_home_feed_segmented_files_enabled","Disabled",670181,0,1322875],[42,"max_concurrent_prefetch",1,670181,0,1322875],[10,"media_prefetcher_default_feature_max_parallel_downloads",1,670181,0,1322875],[87,"kub_cache_strategy","disabled",670181,0,1322875],[10,"media_prefetcher_max_num_parallel_downloads",1,670181,0,1322875],[10,"media_prefetcher_feature_home_feed_segment_prefetch_mode","Default",670181,0,1322875],[10,"media_prefetcher_feature_home_feed_window_size",0,670181,0,1322875],[299,"activity_sheet_preview_play_enabled",true,672292,0,1319304],[299,"custom_reactions_enabled",true,672292,0,1319304],[299,"show_play_context",true,672292,0,1319304],[339,"consumption_enabled",true,673820,0,1323478],[340,"is_page_enabled",true,673820,0,1323478],[52,"free_to_premium_design_refresh",true,674402,0,1316968],[153,"bridge_tracks_curation_enabled",true,674644,0,1320084],[341,"bridge_tracks_curation_enabled",true,674644,0,1320084],[73,"video_length_badge_enabled",true,674674,0,1319808],[342,"write_pull_playback_notification_ble_characteristic_interval_ms",60000,674682,0,1319138],[342,"include_user_match_unauthenticated_devices",true,674682,0,1319138],[243,"social_radar_rx_power_desktop_windows",-50,674682,0,1319138],[342,"on_foregrounded_rediscovery_time_threshold_ms",30000,674682,0,1319138],[342,"write_pull_playback_notification_min_proximity_indicator","far",674682,0,1319138],[342,"write_pull_playback_notification_ble_characteristic",true,674682,0,1319138],[342,"enable_feature",true,674682,0,1319138],[342,"device_proximity_time_threshold_ms",0,674682,0,1319138],[243,"social_radar_rx_power_desktop_mac_os",-50,674682,0,1319138],[109,"listening_activity_prompt_max_dismiss_count",10,674951,0,1319683],[109,"listening_activity_prompt_enabled",true,674951,0,1319683],[109,"listening_activity_prompt_group_chats_enabled",true,674951,0,1319683],[192,"click_action_enum_enabled",true,675233,0,1324127],[268,"series_page_row_actions_enabled",true,676438,0,1323490],[268,"enable_audiobook_data_loader_without_show_cosmos",true,677319,0,1324463],[343,"is_modern_retrieval_row_ui_enabled",true,678024,0,1324891],[344,"cover_art_tilt_enabled",false,678440,0,1324967],[345,"landing_page_redesign_enabled",false,678476,0,1324894],[345,"onboarding_redesign_enabled",false,678476,0,1324894],[345,"outbound_improvements_enabled",false,678476,0,1324894],[327,"is_npv_transition_app_root_layout_migration_on_mobile_enabled",true,678583,0,10115120],[110,"badge_enabled",true,678780,0,1324851],[3,"use_track_info_data_element",true,680577,0,1325537],[280,"third_party_mix_snackbar_enabled",true,680611,0,1325542],[139,"enable_music_content_episode_offlining",false,681941,0,1324623],[170,"episode_curation_trait_enabled",false,681941,0,1324623],[283,"is_audiobook_releases_show_all_enabled",false,682559,0,1325217],[283,"is_audiobook_releases_list_endpoint_enabled",false,682559,0,1325217],[346,"is_list_page_enabled",false,682586,0,1325968],[76,"npv_paid_podcast_banner_enabled",false,683067,0,1325548],[76,"memberships_enabled",false,683067,0,1325548],[347,"is_chaptered_content_fetch_enabled",true,686694,0,1325479],[31,"content_layer_safe_area_insets",true,687243,0,1327058],[69,"content_layer_safe_area_insets",true,687243,0,1327058],[69,"content_layer_optimize_reloads",true,687243,0,1327058],[31,"livestream_ended_state_uses_iteration_count",true,38413,0,1111065],[31,"live_room_mode_enabled",true,38430,0,1111088],[157,"audio_index_max_batch",128,47578,0,1181294],[157,"audio_index_job_delay_seconds",600,47578,0,1181294],[157,"audio_index_batch_period_seconds",180,47578,0,1181294],[21,"update_all_batch_size",250,97496,0,1140515],[19,"accessory_onboarding_enabled",true,104794,0,1146810],[10,"prefetch_allow_all_keys_experiment",true,120803,0,1152525],[21,"always_allow_key_cache",true,120803,0,1152525],[190,"music_videos_enabled",true,186416,0,1176849],[44,"enable_audio_associations",true,186416,0,1176849],[44,"enable_video_associations",true,186416,0,1176849],[56,"handle_track_deferred_close_after_stream_resumption",true,253497,0,1198575],[57,"dont_pause_stopping_track",true,253497,0,1198575],[231,"wrapped_routing_destination","fallback",311529,0,1270150],[232,"init_retry_amount",7,325718,0,1222861],[78,"enable_where_to_play",true,326827,0,1223214],[1,"play_history_shuffle_scorer_history_track_count",80,336894,0,1226077],[1,"play_history_shuffle_scorer_context_history_track_count",40,336894,0,1226077],[1,"play_history_shuffle_scorer_context_track_count",20,336894,0,1226077],[12,"cast_minimum_ms_to_abort_by_transfer_to_same_device",15000,364962,0,1235115],[219,"euterpe_onboarding_screen_enabled",true,378572,0,1264989],[193,"open_new_available_plans_page",true,390338,0,1253245],[194,"is_page_enabled",true,390338,0,1253245],[4,"visibility_threshold_percentage",85,394890,0,1257807],[283,"is_video_tab_enabled",true,409824,0,1249156],[100,"related_audio_card_enabled",true,409824,0,1249156],[348,"allow_showing_music_videos_setting",true,409824,0,1249156],[349,"enable_music_videos_toggle",true,409824,0,1249156],[85,"market_for_disclaimer","non_us_market",417487,0,1251550],[12,"supports_playlist_mixing",true,466630,0,1266036],[232,"init_retry_initial_interval",10000,477023,0,1269165],[87,"kub_adap_bw_estimator_slow_ramp_up_multiplier",90,479378,0,1273840],[87,"kub_adap_bw_estimator_fast_ramp_down_multiplier",10,479378,0,1273840],[87,"kub_adap_bw_estimator_fast_half_life",1,479378,0,1273840],[87,"kub_adap_bw_estimator_slow_ramp_down_multiplier",10,479378,0,1273840],[87,"kub_adap_bw_estimator_slow_half_life",3,479378,0,1273840],[87,"kub_adap_bw_estimator_fast_ramp_up_multiplier",100,479378,0,1273840],[29,"is_on_platform_preview_upload_enabled",true,483793,0,1271445],[1,"enable_artist_separation_shuffle_scorer_for_all",true,487653,0,1272837],[1,"enable_artist_separation_shuffle_scorer",true,487653,0,1272837],[28,"car_mode_support_enabled",false,487708,0,1272851],[47,"lossless_signifiers_in_car_enabled",true,487708,0,1272851],[44,"enable_podcast_sponsored_content",true,488708,0,1273178],[1,"use_play_history_for_autoplay",true,490663,0,1273929],[1,"autoplay_prefetch_threshold",6,490663,0,1273929],[280,"max_allowed_transition_percent_scaled_by_ten",200,491673,0,1274247],[11,"max_auto_transition_length_seconds",35,491673,0,1274247],[253,"enable_audiobooks",true,492524,0,10000137],[4,"enable_edge_to_edge_video_mdc_in_main_feed",true,492690,0,1274543],[4,"enable_video_promo_recsplanation_header_in_main_feed",false,492690,0,1274543],[4,"enable_edge_to_edge_video_mdc_in_subfeeds",true,492699,0,1274544],[350,"timekeeper_measurements_enabled",true,494084,0,1274938],[77,"loadable_factory_backoff_on_failure_enabled",true,494221,0,1274974],[87,"kub_adap_on_sharing_enabled",true,495088,0,10000146],[225,"show_profile_completion","try",495570,0,10000150],[225,"profile_completion_ms_delay",800,495570,0,10000150],[1,"enable_shuffle_order_event",true,495838,0,10000158],[1,"shuffle_sequence_event_tracks_limit",50,495838,0,10000158],[1,"enable_shuffle_context_event",true,495838,0,10000158],[350,"shelf_timeout_interval_seconds",5,498065,0,10000171],[351,"enable_active_audio_route_provider",true,498861,0,10000198],[352,"global_private_session_enabled",true,498992,0,10000202],[87,"kubrick_progressive_on_other_videos_enabled",true,500390,0,10000219],[11,"auto_transition_allow_2_4_time_signature",true,501847,0,10000236],[107,"enabled",true,504355,0,10000271],[107,"enable_message_reinvent_free_n_p_v_suggestions_upsell",false,504355,0,10000271],[107,"max_account_age_days",65536,504355,0,10000271],[87,"kub_adap_on_other_videos_enabled",true,507962,0,10000323],[353,"gradient_border_enabled",true,512496,0,10000444],[265,"is_app_launch_dialog_enabled",false,516697,0,10000477],[279,"is_age_assurance_reroute_enabled",true,516697,0,10000477],[109,"age_assurance_required_icon_on_chat_rows",true,516697,0,10000477],[72,"use_estimator",true,520117,0,10000848],[72,"enable_podcast_ad_transparency",true,520117,0,10000848],[72,"log_ad_transparency_event",true,520117,0,10000848],[354,"enable_can_play_content_extended_verdict","Enabled",520265,0,10000874],[99,"video_first_content_type",true,520390,0,10000889],[100,"disable_video_preview",true,520390,0,10000889],[355,"enabled",true,521995,0,10001007],[87,"kub_temp_flag_fix_should_not_resume_when_background_playback_not_allowed",false,522286,0,10001054],[11,"auto_transition_use_beats_hash_for_validation",true,523771,0,10001143],[1,"enable_player_smart_shuffle_signals",true,523864,0,10001144],[1,"disable_unified_reset_signal",true,523864,0,10001144],[159,"use_player_signals_api_for_smart_shuffle",true,523864,0,10001144],[21,"update_all_batch_interval_milliseconds",150,524872,0,10001208],[105,"enable_filter_and_sort",true,526385,0,10001308],[12,"stop_observing_after_track_end",true,527498,0,10001389],[1,"enable_age_assurance_restrictions_mv_integration",true,528207,0,10001283],[265,"episode_play_interceptor_enabled",true,528207,0,10001283],[2,"enable_age_assurance",true,528207,0,10001283],[3,"audio_video_switch_button_show_age_assurance_indicator",true,528207,0,10001283],[139,"use_visual_identity_trait_for_episodes",true,528207,0,10001283],[1,"enable_age_assurance_filter_episodes",true,528207,0,10001283],[174,"show_episode_age_restriction_visuals",true,528207,0,10001283],[77,"open_npv_on_dismiss_enabled",true,528360,0,10001655],[3,"queued_badge",true,528606,0,10001780],[49,"queue_badge",true,528606,0,10001780],[94,"is_page_enabled",true,530806,0,10002246],[99,"lyrics_under_cover_art_enabled",true,531196,0,10002467],[155,"lyrics_on_canvas_enabled",true,531196,0,10002467],[112,"is_lyrics_cache_v2_enabled",true,531196,0,10002467],[112,"persistent_selected_state_enabled",true,531196,0,10002467],[112,"lyrics_context_menu_toggle_enabled",true,531196,0,10002467],[112,"lyrics_entry_point_enabled",false,531196,0,10002467],[72,"max_http_retry_limit",5,534918,0,10003225],[72,"max_http_timeout_seconds",2,534918,0,10003225],[11,"auto_transition_use_corrected_segment_bounds",true,536059,0,10003987],[356,"recap_observe_page_match_enabled",true,537219,0,10004695],[12,"zeroconf_minimum_ms_to_abort_by_transfer_to_same_device",15000,539404,0,10007718],[240,"generic_items_count_enabled",true,540707,0,10008915],[280,"playlist_reordering_minimum_tracks",3,541132,0,10009338],[19,"sony_headphones_onboarding_enabled",true,541843,0,10010056],[88,"enable_simple_cache",true,541843,0,10010056],[19,"jabra_elite_interactive_onboarding_enabled",true,541844,0,10010057],[58,"should_show_polls_feature_in_episode_page",true,543340,0,10012475],[58,"is_enabled_on_npv_for_video_episodes",true,543340,0,10012475],[44,"enable_podcast_poll",true,543340,0,10012475],[254,"enable_podcast_chapter",true,550499,0,10029968],[1,"enable_segment_rules",true,550499,0,10029968],[1,"enable_segment_switch_node",true,550499,0,10029968],[1,"enable_pointer_track_media_start_fix",true,550499,0,10029968],[1,"enable_standalone_seek_capping",true,550499,0,10029968],[139,"seek_to_creator_start_position",true,550508,0,10029988],[1,"enable_passthrough_timestamp_correction",true,550508,0,10029988],[12,"dial_minimum_ms_to_abort_by_transfer_to_same_device",15000,552561,0,10033761],[23,"liked_songs_filter_chips_source","subjective",553256,0,10034434],[77,"auto_retry_only_on_certain_status_codes",true,555245,0,10035949],[77,"page_request_auto_retry_enabled",true,555245,0,10035949],[77,"manual_pagination_retry_button_enabled",true,555245,0,10035949],[109,"message_links_enabled",true,557910,0,10037280],[45,"image_gallery_enabled",true,557989,0,10037305],[46,"episode_companion_content_enabled",true,557989,0,10037305],[45,"pilot_shows_enabled",true,557989,0,10037305],[45,"rich_content_image_enabled",true,557989,0,10037305],[45,"looping_video_enabled",true,557989,0,10037305],[44,"enable_companion_content",true,557989,0,10037305],[311,"entity_type_spotify_enabled",true,559439,0,10038126],[109,"add_entity_flow","entity_picker",559439,0,10038126],[18,"observability_platform_enabled",true,562018,0,10039913],[357,"enable_playback_timeout_service",true,565207,0,10041639],[103,"playback_slow_ms",20000,565207,0,10041639],[103,"playback_timeout_ms",180000,565207,0,10041639],[57,"playback_timeout_action","Pause",565207,0,10041639],[103,"clear_ui_latency_for_pause_before_play",true,565207,0,10041639],[357,"handle_stuck_error_enabled",true,565207,0,10041639],[103,"track_stuck_timeout_ms",180000,565207,0,10041639],[357,"ubi_impression_v2_logging_enabled",true,565207,0,10041639],[357,"enable_playback_timeout_error_ui",true,565207,0,10041639],[72,"enable_ad_request_metrics",true,565756,0,10041791],[10,"media_prefetcher_feature_npv_manifests_window_size",1,567404,0,10042895],[3,"prefetch_video_manifest",true,567404,0,10042895],[1,"enable_shuffle_uri_deduplication",true,568724,0,10043589],[138,"smart_control_icon_mode","icon_2d",569685,0,10043846],[12,"cast_use_device_type_from_getinfo",true,571819,0,10044364],[193,"referrals_settings_sub_header_copy","free_premium_for_friends",571892,0,10044366],[280,"backend_auto_transition_enabled",true,572129,0,10044391],[11,"use_backend_auto_transition",true,572129,0,10044391],[11,"auto_transition_allow_octave_bpm_correction",true,572252,0,10044395],[193,"premium_referrals_settings_item_enabled",true,573492,0,10044392],[50,"referrals_entrypoint_section_enabled",true,573492,0,10044392],[109,"side_drawer_max_chats_visible",10,574537,0,10044845],[1,"enable_user_settings_can_disable_smart_shuffle",true,575790,0,10045176],[112,"offline_download_delay_ms",2000,577086,0,10045455],[350,"persistent_cache_enabled",true,577608,0,10045602],[358,"send_continuous_view_event",true,578040,0,10045630],[358,"send_noncontinuous_view_event",true,578040,0,10045630],[57,"context_player_controls_playback_speed",true,578795,0,10045755],[113,"use_playback_settings_system",true,578795,0,10045755],[1,"enable_shared_global_playback_settings",true,578795,0,10045755],[31,"fullscreen_picture_in_picture",true,580940,0,10046535],[34,"pip_enabled",true,580940,0,10046535],[31,"picture_in_picture",true,580940,0,10046535],[57,"video_use_end_position_and_seek",true,581089,0,10046605],[359,"sharing_enabled",true,584072,0,10047619],[359,"enable_auto_create_playlist",true,584072,0,10047619],[359,"is_song_dna_enabled",true,584072,0,10047619],[360,"is_song_dna_context_menu_enabled",true,584072,0,10047619],[283,"is_ai_attribution_enabled",true,584188,0,10047581],[361,"ubi_impression_v2_logging_enabled",true,584227,0,10047654],[362,"event_based_reporting_enabled",true,584376,0,10047704],[1,"enable_shuffle_settings",true,587146,0,10048427],[87,"kubrick_short_form_content_duration_threshold_s",600,592129,0,10049514],[363,"tag_value","none",592362,0,10049773],[364,"is_quiz_question_reporting_enabled",false,592362,0,10049773],[86,"enable_backend_personas",true,593723,0,10050166],[365,"logged_in_auth_cold_launch_enabled",false,594932,0,10050541],[365,"age_verification_enabled",false,594932,0,10050541],[366,"enable_handler",true,595836,0,10050797],[366,"enable_url_interceptor",true,595836,0,10050797],[367,"use_stream_reporting_module",true,597276,0,10051193],[368,"enable_stream_reporting_logger_prototype",true,597276,0,10051193],[87,"kub_temp_flag_fix_capture_protection_with_active_recording",true,598335,0,10051314],[109,"delete_chat_for_admin_enabled",true,599208,0,10051621],[109,"chat_deletion_improvements_enabled",true,599208,0,10051621],[280,"auto_lens_from_backend_enabled",true,599256,0,10051642],[139,"append_auto_lens",true,599256,0,10051642],[254,"enable_podcast_highlight",true,599356,0,10051699],[254,"enable_podcast_clip",true,599356,0,10051699],[135,"core_include_your_highlights",true,599356,0,10051699],[77,"multiplayer_enabled",true,600427,0,10051882],[139,"use_visual_identity_trait_in_pl_mosaic",true,600502,0,10051914],[87,"kub_adap_on_spotify_audio_enabled",false,602018,0,10052372],[12,"supports_zephyr",true,602844,0,10052795],[369,"connect_transfer_messaging_enabled",true,602844,0,10052795],[369,"opt_in_speed_controls_enabled",true,602844,0,10052795],[369,"validate_transitions_using_core_enabled",true,602844,0,10052795],[136,"core_local_files_enabled_from_core",true,603418,0,10052905],[12,"lg_websocket_precheck_timeout_ms",10000,603698,0,10053021],[109,"custom_reactions_enabled",true,605489,0,10053738],[109,"recent_reactions_enabled",true,605489,0,10053738],[343,"is_chapter_selector_page_enabled",true,607636,0,10054495],[126,"use_new_playback_controller",true,607779,0,10054663],[11,"auto_transition_use_curve_overrides",true,609021,0,10054956],[370,"progress_bar_enabled",true,609220,0,10055589],[371,"enable_guest_controls_sheet",true,609349,0,10055697],[372,"enable_guest_controls_queue_header_entry_point",true,609349,0,10055697],[1,"enable_video_first_persistence",true,609605,0,10055800],[203,"min_connection_duration",3000,613429,0,10056887],[373,"is_resolve_and_notify_enabled",true,613598,0,10056929],[374,"stop_advertising_on_background",false,613598,0,10056929],[373,"is_delete_notifications_on_silent_push_enabled",true,613598,0,10056929],[241,"enable_background_activation_mode",true,613598,0,10056929],[228,"is_nearby_jam_invite_deeplink_enabled",true,613598,0,10056929],[373,"is_remote_notifications_enabled",true,613598,0,10056929],[373,"is_delete_notifications_on_foreground_enabled",true,613598,0,10056929],[10,"sliding_window_segmented_video_prefetching_enabled",true,613675,0,10057009],[10,"media_prefetcher_feature_context_player_future_window_size",5,613675,0,10057009],[1,"enable_global_play_history",true,614362,0,10057580],[1,"play_history_shuffle_scorer_use_context_presence_instead_of_context_uri",true,614362,0,10057580],[254,"enable_play_history",true,614362,0,10057580],[283,"is_artist_facts_enabled",true,614908,0,10058034],[73,"new_artist_verified_badge_enabled",true,614908,0,10058034],[70,"is_new_artist_verified_badge_enabled",true,614908,0,10058034],[283,"is_new_artist_verified_badge_enabled",true,614908,0,10058034],[350,"group_shares_enabled",true,616850,0,10059648],[45,"sentence_trimming_enabled",true,617184,0,10059773],[45,"creator_timestamp_play_enabled",true,617184,0,10059773],[45,"stand_alone_page_ad_detection_enabled",true,617184,0,10059773],[45,"npv_passthrough_enabled",true,617184,0,10059773],[45,"low_precision_check_enabled",true,617184,0,10059773],[102,"is_passthrough_creator_timestamp_enabled",true,617184,0,10059773],[103,"share_link_start_position_resolving_timeout",3000,617184,0,10059773],[45,"content_layer_migration_enabled",true,617184,0,10059773],[254,"enable_revisions_stored_events",false,617451,0,10059940],[254,"revisions_stored_events_sample_rate",100,617451,0,10059940],[271,"enable_wide_radius_boundary_enhancement",true,617786,0,10060131],[109,"clip_direct_playback_enabled",true,617833,0,10060162],[280,"three_band_waveform_enabled",true,617903,0,10060253],[375,"enable_desync_jam_hat",true,618205,0,10060424],[174,"use_enabled_self_sizing_invalidation",true,618892,0,10060702],[109,"super_connect_pairing_enabled",true,618912,0,10060725],[4,"send_is_tablet_header",true,621032,0,10061672],[155,"canvas_enabled_ipad",true,621032,0,10061672],[327,"now_playing_view_initial_mode","Collapsed",621032,0,10061672],[95,"send_is_tablet_header",true,621032,0,10061672],[1,"enable_reshuffle_signal",true,621340,0,10061770],[332,"is_reshuffle_enabled",true,621340,0,10061770],[200,"is_edit_chapter_enabled",true,623044,0,10063144],[361,"is_list_player_enabled",true,623054,0,10063145],[161,"expiry_video_manifest",10800,623876,0,10063620],[26,"alexa_account_linking_nudge_duration",30,625492,0,10064388],[26,"alexa_account_linking_nudge_cadence",7,625492,0,10064388],[299,"carousel_enabled",true,625611,0,10064433],[299,"enable_text_input_detail_sheet",true,625611,0,10064433],[299,"show_track_row_in_settings_sheet",true,625611,0,10064433],[299,"show_view_others_listening_activity_setting",true,625611,0,10064433],[103,"audio_renderer_buffer_request_size_ms",100,626301,0,10064675],[103,"audio_driver_name","Unspecified",626301,0,10064675],[376,"use_core_equalizer",false,626301,0,10064675],[103,"track_extra_silence_in_gappy_transitions_in_renderer",false,626301,0,10064675],[103,"media_player_gappy_silence_time",400,626301,0,10064675],[377,"enable_equalizer",false,626301,0,10064675],[103,"media_player_log_boombox_timeline_contents",false,626301,0,10064675],[103,"media_player_add_placeholder_none_transition",false,626301,0,10064675],[5,"enable_unify_playlist_explorer_entry_point",true,626508,0,10064763],[378,"is_bulk_redownload_enabled",true,626851,0,10064904],[379,"enable_jam_lens_manager",true,627691,0,10065152],[332,"jam_utility_session_modifier","add_to_queue",628362,0,10065432],[360,"is_audiobook_chapter_mark_as_finished_enabled",true,628775,0,10065682],[138,"message_box_min_days_after_dismissed",30,629385,0,10065919],[143,"enable_horizontal_carousel_natively",true,630037,0,10066343],[380,"route_entity_stickers_through_webgate",true,630602,0,10066937],[381,"use_ubi_journey_token_encoder_for_child_qr_code_login_link",true,632728,0,10066958],[138,"show_logout_for_all_devices",true,633271,0,10067902],[10,"sliding_window_audio_max_window_size_non_metered",8,634599,0,10068472],[10,"sliding_window_audio_max_window_size_metered",8,634599,0,10068472],[10,"sliding_window_audio_window_size_increment_metered",2,634599,0,10068472],[10,"sliding_window_rate_limiter_max_size_minutes",90,634599,0,10068472],[10,"sliding_window_rate_limiter_max_size_megabytes",500,634599,0,10068472],[10,"sliding_window_audio_min_window_size_metered",2,634599,0,10068472],[1,"enable_playlist_video_toggle_persistence",true,635626,0,10069144],[157,"offline_playable_cache_on_list_platform",true,635854,0,10069289],[87,"kub_temp_flag_abr_downshift_video_under_low_water_mark",true,636988,0,10069919],[87,"kub_temp_flag_abr_downshift_audio_under_low_water_mark",true,636988,0,10069919],[113,"enable_speed_shortcuts_v2",true,637011,0,10069920],[298,"enable_speed_shortcuts_v2",true,637011,0,10069920],[3,"enable_speed_shortcuts_v2",true,637011,0,10069920],[350,"visual_identity_trait_cover_enabled",true,637692,0,10070100],[4,"simple_card_visual_identity_trait_cover_enabled",true,637692,0,10070100],[4,"shortcuts_visual_identity_trait_enabled",true,637692,0,10070100],[4,"action_card_visual_identity_trait_enabled",true,637692,0,10070100],[382,"is_timeline_selector_enabled",true,639181,0,10071534],[382,"is_npv_entry_point_available",true,639181,0,10071534],[374,"enable_ble_discovery_snapshot",true,639306,0,10073884],[4,"enable_per_section_instrumentation",true,640681,0,10076653],[383,"create_new_mixed_playlist_enabled",true,641789,0,10078297],[384,"enable_note_saved_sheet",true,641993,0,10078419],[157,"eager_reload_needed",false,642135,0,10078524],[72,"state_update_on_ad_config_loaded",true,643497,0,10079999],[280,"waveform_minimap_drag_haptic_enabled",true,643573,0,10080022],[280,"waveform_minimap_enabled",true,643573,0,10080022],[179,"skubb_enabled",true,644289,0,10081268],[179,"skubb_playback_enabled",true,644289,0,10081268],[61,"enable_timestamps_for_passthrough_episodes",true,644545,0,10081481],[61,"passthrough_timestamp_mapping_timeout_ms",2000,644545,0,10081481],[61,"enable_reaction_picker_in_sheet",true,644707,0,10081578],[385,"enable_v2_endpoint",true,644868,0,10081723],[280,"use_linear_curves_for_editing_enabled",true,644973,0,10081872],[280,"curve_editing_enabled",true,644973,0,10081872],[280,"movable_curve_endpoints_enabled",true,644973,0,10081872],[280,"minigrid_enabled",true,644973,0,10081872],[280,"curve_editing_snapping_enabled",true,644973,0,10081872],[73,"autocomplete_improvement_updated_sizes_enabled",true,646760,0,10084118],[73,"autocomplete_improvement_two_lines_enabled",true,646760,0,10084118],[73,"improved_spotify_playlist_logic_enabled",true,646764,0,10084120],[386,"milestone_1_feedback_enabled",true,647151,0,10084472],[386,"milestone_2_feedback_enabled",true,647155,0,10084473],[386,"in_stream_feedback_enabled",true,647156,0,10084474],[268,"book_progress_on_lock_screen_enabled",true,647755,0,10085513],[283,"is_offline_available_songs_enabled",true,648326,0,10085971],[73,"enable_album_new_releases_signifier",true,649429,0,10086677],[232,"enable_common_capping",true,649641,0,10087239],[29,"is_track_uri_to_facebook_feed_enabled",true,649731,0,10087388],[29,"is_track_uri_to_facebook_stories_enabled",true,649734,0,10087389],[235,"is_sidedrawer_header_entry_point_enabled",true,650212,0,10088148],[174,"pin_curation_actions","always",650606,0,10088617],[265,"is_dynamic_settings_note_enabled",true,651979,0,10090994],[311,"entity_type_gifs_enabled",true,652795,0,10091660],[87,"json_support_for_offlining",true,653062,0,10091960],[31,"video_quality_options",true,653486,0,10092661],[31,"persist_video_quality_selection",false,653486,0,10092661],[280,"pinch_to_zoom_enabled",true,654779,0,10095099],[369,"track_context_menu_enabled",true,656112,0,10098046],[369,"enabled",true,656112,0,10098046],[387,"audio_driver_name","AudioUnit2Renderer",660598,0,10103766],[377,"constant_pre_gain",true,660598,0,10103766],[99,"mixing_transition_enabled",true,663010,0,10106103],[31,"mixing_transition_view_enabled",true,663010,0,10106103],[155,"mixing_transition_enabled",true,663010,0,10106103],[283,"is_series_list_author_page_enabled",true,666961,0,10109475],[268,"series_link_about_tab_enabled",true,666961,0,10109475],[268,"series_shelf_mlt_tab_enabled",true,666961,0,10109475],[268,"npv_chapter_list_entry_point_enabled",true,666983,0,10109522],[280,"available_styles_version",8,666995,0,10109543],[280,"effects_style_enabled",true,666995,0,10109543],[280,"opt_in_new_effects_enabled",true,666995,0,10109543],[4,"stale_response_policy","stale_while_revalidate",670874,0,10103256],[73,"add_oomph",true,671568,0,10114218],[268,"credits_search_link_enabled",true,674468,0,10117283],[283,"is_series_metadata_lazy_load_enabled",true,674474,0,10117284],[268,"series_shelf_use_cached_container_uri_enabled",true,674474,0,10117284],[268,"cwp_deferred_tab_loading_enabled",true,674474,0,10117284],[246,"allow_curating_audiobooks_and_non_audiobooks_in_the_same_list",true,675106,0,10118291],[152,"fully_support_audiobooks",true,675106,0,10118291],[299,"activity_sharing_with_following_available",true,677374,0,10121456],[299,"listening_activity_for_groups_enabled",true,677400,0,10121504],[280,"beatmatch_toggle_enabled",true,678791,0,10123884],[29,"is_elements_api_migration_enabled",true,679173,0,10124429],[246,"save_on_dismissal_page_enabled",true,680427,0,10125594],[170,"sheet_peek_height_mode","minimal",680427,0,10125594],[246,"add_remove_on_selection_enabled",true,680427,0,10125594],[246,"explicit_cancel_done_buttons_enabled",true,680427,0,10125594],[170,"snackbar_disabled",true,680427,0,10125594],[246,"peek_visible_rows_percent",270,680427,0,10125594],[246,"sheet_peek_height_mode","minimal",680427,0,10125594],[246,"transparent_dimming_enabled",true,680427,0,10125594],[1,"speed_content_experience_rules_mode","all_items",681468,0,10126672],[388,"enable_content_agnostic_episode_traits",true,681486,0,10126731],[157,"scan_batch_delay_background_ms",50,681511,0,10126755],[157,"enforce_scan_time_budget",true,681512,0,10126756],[31,"now_playing_manager_refactor",true,681550,0,10126884],[382,"is_audio_timeline_enabled",true,681625,0,10127174],[87,"kub_temp_flag_gate_render_on_available_media",true,681662,0,10127241],[79,"enable_unified_content_switcher",true,684224,0,10131833],[115,"episode_chapters_from_list_platform",true,684778,0,10132588],[19,"spotify_go_feature_enabled",false,685195,0,10132981],[389,"spotify_tap_feature_enabled",true,685195,0,10132981],[390,"this_is_artist_header_creator_enabled",true,685978,0,10134509],[369,"sync_lyrics_enabled",true,686119,0,10134626],[280,"bar_duration_from_current_transition_enabled",true,686120,0,10134627],[174,"use_collection_view",true,686607,0,10134679]]}';
var SNAPSHOT_CACHE = { common: null, legacy: null, v9_1_76: null };
var SNAPSHOT_SWITCH_VERSION = [9, 1, 76];

// Assignments taken from the server instead of the snapshot.
// "server": only the server value is kept; when the server omits it, the app default applies.
// "fallback": the server value wins when present, otherwise the snapshot value stays. Wrapped
// needs a routing destination: without one the app does nothing when Wrapped is opened.
var LIVE_ASSIGNMENT_KEYS = {
  "ios-campfire-properties-impl.campfire_feature_enabled": "server",
  "ios-feature-sidedrawer-platform.is_list_page_enabled": "server",
  "ios-feature-lyrics.lyrics_offline_enabled": "server",
  "ios-system-campaigns.wrapped_routing_destination": "fallback",
  "ios-betamax-sdkintegration.kub_on_wrapped_enabled": "fallback",
};

// Real account entitlements: the server rejects the operation anyway, spoofing them only breaks the UI.
var SERVER_AUTHORITATIVE_ATTRIBUTES = [
  "offline",
  "can-use-offline",
  "has-offline-state",
  "max-offline-downloads-per-device",
  "max-offline-tracks",
  "offline-backup",
  "lyrics-offline",
  "very-high-bitrate",
  "audio-quality",
  "social-session",
  "social-session-free-tier",
  "jam-social-session",
];

// Targeted changes applied after the snapshot: [name, scope, action, value].
// remove: drop every match; setBool/setEnum: change the matches; forceBool: change the matches or append.
var RULES = [
  ["crossfade_enabled", "ios-feature-settings", "forceBool", true],
  ["automix_enabled", "ios-feature-settings", "forceBool", true],
  ["crossfade_enabled", "core-playback-setup", "forceBool", true],
  ["use_playback_settings_crossfade", "ios-feature-settings", "forceBool", false],
  ["use_playback_settings_gapless", "ios-feature-settings", "forceBool", false],
  // capping
  ["enable_common_capping", null, "remove"],
  ["enable_pns_common_capping", null, "remove"],
  ["enable_pick_and_shuffle_common_capping", null, "remove"],
  ["enable_pick_and_shuffle_dynamic_cap", null, "remove"],
  ["pick_and_shuffle_timecap", null, "remove"],
  [null, "ios-feature-queue", "remove"],
  ["enable_free_on_demand_experiment", null, "remove"],
  ["enable_free_on_demand_context_menu_experiment", null, "remove"],
  ["enable_mft_plus_queue", null, "remove"],
  ["enable_mft_plus_extended_queue", null, "remove"],
  ["enable_playback_timeout_service", null, "setBool", false],
  ["enable_playback_timeout_error_ui", null, "setBool", false],
  ["playback_timeout_action", null, "setEnum", "Nothing"],
  ["is_remove_from_queue_enabled_for_mft_plus", null, "remove"],
  ["is_reordering_for_mft_plus_allowed", null, "remove"],
  // ads and campaigns
  ["ads", null, "setBool", false],
  ["ad_metadata", null, "remove"],
  ["ad_slots", null, "remove"],
  ["enable_ads", null, "setBool", false],
  ["enable_audio_ads", null, "setBool", false],
  ["enable_display_ads", null, "setBool", false],
  ["enable_video_ads", null, "setBool", false],
  ["enable_premium_upsell", null, "setBool", false],
  ["enable_upsell", null, "setBool", false],
  ["show_upsell", null, "setBool", false],
  ["show_premium_upsell", null, "setBool", false],
  ["enable_campaigns", null, "setBool", false],
  ["enable_promotions", null, "setBool", false],
  ["enable_search_upsell", null, "setBool", false],
  ["enable_home_upsell", null, "setBool", false],
  // free-tier prompts moved into dedicated services since 9.1.66
  ["is_enabled_pt2", "ios-feature-shuffletoggleupsell", "forceBool", false],
  ["linear_upsell_new_style_experiment_enabled", "ios-feature-shuffletoggleupsell", "forceBool", false],
  ["play_modes_upsell_new_style_experiment_enabled", "ios-feature-shuffletoggleupsell", "forceBool", false],
  ["free_user_shuffle_upsell_sheet_enabled", "ios-jam-freeusershuffleupsellsheetpage-impl", "forceBool", false],
  ["free_user_skip_upsell_sheet_enabled", "ios-jam-freeuserskipupsellpage-impl", "forceBool", false],
  ["free_hosted_jams_upsell_enabled", "ios-jam-freehostedjamsupsell-impl", "forceBool", false],
  ["premium_gated_start_jam_buttons_enabled", "ios-sociallistening-configuration-impl", "forceBool", false],
  ["is_promo_cta_enabled", "ios-reinventfree-contextualupsellpremiumpromo-impl", "forceBool", false],
  ["show_time_cap_upsell_with_premium_badge", "ios-reinventfree-contextualupsellpremiumpromo-impl", "forceBool", false],
  ["enable_video_time_cap_upsell", "ios-reinventfree-controllerui-impl", "forceBool", false],
  ["enable_video_time_cap_upsell_on_search", "ios-reinventfree-controllerui-impl", "forceBool", false],
  ["music_video_upsell_enabled", "ios-reinventfree-timecappivot-impl", "forceBool", false],
  ["is_gbb_upsell_enabled", "ios-settings-mediaqualitypageplugin-impl", "forceBool", false],
  ["should_show_pigeon_upsell", "ios-settings-mediaqualitypageplugin-impl", "forceBool", false],
  ["preview_ended_upsell_enabled", "ios-system-listeningparties", "forceBool", false],
  ["enable_sponsored_content", null, "setBool", false],
  ["enable_sponsored_playlists", null, "setBool", false],
  ["enable_sponsored_sessions", null, "setBool", false],
  // ad on app open (home banner)
  [null, "ios-ad-on-app-open", "remove"],
  [null, "ios-feature-adonappopen", "remove"],
  ["is_ad_on_app_open_enabled", null, "setBool", false],
  ["ad_on_app_open_enabled", null, "setBool", false],
  ["adonappopen_enabled", null, "setBool", false],
  // marquee and leave-behind overlays
  [null, "marquee", "remove"],
  [null, "ios-feature-marquee", "remove"],
  [null, "leavebehindadsbase", "remove"],
  [null, "ios-feature-leavebehindadsbase", "remove"],
  ["unified_leavebehind_npv_scroll_music_enabled", "ios-nowplaying-scroll-impl", "forceBool", false],
  ["unified_leavebehind_npv_scroll_podcast_enabled", "ios-nowplaying-scroll-impl", "forceBool", false],
  ["use_unified_leavebehind_fetch", "ios-feature-embeddedplaylist", "forceBool", false],
  ["foreground_enabled", "ios-adsnowplaying-embeddednpv-impl", "forceBool", false],
  ["music_track_change_enabled", "ios-adsnowplaying-embeddednpv-impl", "forceBool", false],
  ["enable_ads_on_podcast", "ios-adsnowplaying-embeddednpv-impl", "forceBool", false],
  // in-stream, embedded and platform ad scopes
  [null, "ios-feature-instreamads", "remove"],
  [null, "ios-adsembedded-embeddedctaelements-impl", "remove"],
  [null, "ios-adsnowplaying-embeddednpv-impl", "remove"],
  [null, "ios-adsplatform-elementimpl", "remove"],
  [null, "ios-system-adssponsoredcontext", "remove"],
  ["enable_ads_connect_state_observer", "ios-feature-adsbase", "setBool", false],
  ["enable_minimal_preroll_management", "ios-feature-adsbase", "setBool", false],
  ["enable_swift_ads_base_movement_logger", "ios-feature-adsbase", "setBool", false],
  [null, "ios-feature-adsswift", "remove"],
  ["embedded_npv_video_show_with_canvas", "ios-feature-adsnowplayingui", "forceBool", false],
  ["sponsored_context_mismatch_aderror_enabled", "ios-feature-adssponsoredcontext", "setBool", false],
  ["sponsored_playlist_v2_enabled", "ios-feature-adssponsoredcontext", "setBool", false],
  ["sponsored_npb_slot_fetch_enabled", "ios-feature-adssponsoredcontextnpbattachment", "setBool", false],
  [null, "ios-feature-adsidentitytracking", "remove"],
  // search page promotions
  ["prompted_playlist_merchandizing_enabled", "ios-feature-search", "setBool", false],
  ["social_proof_playlist_enabled", "ios-feature-search", "setBool", false],
  ["social_proof_plays_in_search_enabled", "ios-feature-search", "setBool", false],
  ["video_carousel_section_enabled", "ios-feature-search", "setBool", false],
  ["watch_feed_section_enabled", "ios-feature-search", "setBool", false],
  // legacy unscoped flags
  ["enable_popups", null, "setBool", false],
  ["enable_leave_behind_ads_card_element", null, "setBool", false],
  ["music_npv_leavebehinds_enabled", null, "setBool", false],
  ["enable_ads_on_podcast", null, "setBool", false],
  ["enable_display_element", null, "setBool", false],
  ["enable_video_element", null, "setBool", false],
  ["is_promo_cta_enabled", null, "setBool", false],
  ["show_time_cap_upsell_with_premium_badge", null, "setBool", false],
  ["enable_video_time_cap_upsell", null, "setBool", false],
  ["enable_video_time_cap_upsell_on_search", null, "setBool", false],
  ["music_video_upsell_enabled", null, "setBool", false],
  ["is_gbb_upsell_enabled", null, "setBool", false],
  ["should_show_pigeon_upsell", null, "setBool", false],
  ["disable_suggested_tracks_upsell", null, "setBool", true],
  ["is_enabled_pt2", null, "setBool", false],
  ["show_skip_button_during_skippable_ads", null, "setBool", true],
  ["sponsored_playlist_v2_header_dismissible", null, "setBool", true],
  ["use_mock_sponsorship_endpoint", null, "setBool", false],
  ["enable_popup", null, "setBool", false],
  ["show_popups", null, "setBool", false],
  ["show_popup", null, "setBool", false],
  ["enable_interstitials", null, "setBool", false],
  ["enable_interstitial", null, "setBool", false],
  ["enable_overlays", null, "setBool", false],
  ["enable_overlay", null, "setBool", false],
  ["enable_promotions_on_home", null, "setBool", false],
  ["enable_promotions_on_search", null, "setBool", false],
  ["enable_billboard", null, "setBool", false],
  ["enable_billboards", null, "setBool", false],
  ["should_nova_scroll_use_scrollsita", null, "remove"],
  // lyrics sharing is gated behind a premium-only flag
  ["enable_lyrics_share", "ios-feature-lyrics", "forceBool", true],
  ["lyrics_share_enabled", "ios-feature-lyrics", "forceBool", true],
  ["enable_lyrics_sharing", "ios-feature-lyrics", "forceBool", true],
  ["is_lyrics_share_enabled", "ios-feature-lyrics", "forceBool", true],
  ["lyrics_shareable", "ios-feature-lyrics", "forceBool", true],
  ["enable_share_link_preview_uploads", "ios-feature-lyrics", "forceBool", true],
  ["enable_sharing_v2", "ios-feature-lyrics", "forceBool", true],
];

// Names that look like ad flags but must stay on (they hide or shorten ads).
var COHORT_KEEP = /^disable_|dismissible|skip_button/;
var COHORT_TOKENS = {
  ad: 1, ads: 1, adsbase: 1, adsswift: 1, adonappopen: 1, instreamads: 1,
  leavebehind: 1, leavebehinds: 1, leavebehindadsbase: 1, marquee: 1,
  upsell: 1, upsells: 1, sponsored: 1, adssponsoredcontext: 1, realtimead: 1,
};

// ---------------------------------------------------------------------------------------------------
// Protobuf helpers (wire types 0, 1, 2 and 5; values above 2^53 are not expected in these messages).

function readVarint(b, p) {
  var v = 0, m = 1;
  for (;;) {
    if (p >= b.length) throw new Error("truncated varint");
    var c = b[p++];
    v += (c & 0x7f) * m;
    if ((c & 0x80) === 0) return { value: v, pos: p };
    m *= 128;
  }
}
function writeVarint(v) {
  var out = [];
  while (v >= 0x80) {
    out.push((v % 0x80) | 0x80);
    v = Math.floor(v / 0x80);
  }
  out.push(v);
  return out;
}
function concat(parts) {
  var n = 0, i;
  for (i = 0; i < parts.length; i++) n += parts[i].length;
  var out = new Uint8Array(n), o = 0;
  for (i = 0; i < parts.length; i++) {
    out.set(parts[i], o);
    o += parts[i].length;
  }
  return out;
}
// Splits one message into its fields; each field keeps its raw bytes and, for wire type 2, its payload.
function parseFields(b) {
  var fields = [], p = 0;
  while (p < b.length) {
    var start = p, key = readVarint(b, p), no = Math.floor(key.value / 8), wire = key.value % 8;
    p = key.pos;
    var payloadStart = -1;
    if (wire === 0) p = readVarint(b, p).pos;
    else if (wire === 1) p += 8;
    else if (wire === 5) p += 4;
    else if (wire === 2) {
      var len = readVarint(b, p);
      payloadStart = len.pos;
      p = len.pos + len.value;
    } else throw new Error("unsupported wire type " + wire);
    if (p > b.length) throw new Error("truncated field " + no);
    fields.push({ no: no, wire: wire, raw: b.subarray(start, p), payload: wire === 2 ? b.subarray(payloadStart, p) : null });
  }
  return fields;
}
function encodeLengthDelimited(no, payload) {
  return concat([new Uint8Array(writeVarint(no * 8 + 2)), new Uint8Array(writeVarint(payload.length)), payload]);
}
// A negative int32 is a 64-bit two's complement varint (10 bytes): high word all ones, low word the value.
function writeVarintSigned(v) {
  if (v >= 0) return writeVarint(v);
  var lo = v >>> 0, hi = 0xffffffff, out = [];
  for (var i = 0; i < 9; i++) {
    out.push((lo & 0x7f) | 0x80);
    lo = ((lo >>> 7) | (hi << 25)) >>> 0;
    hi = hi >>> 7;
  }
  out.push(lo & 0x7f);
  return out;
}
function encodeVarintField(no, value) {
  return new Uint8Array(writeVarint(no * 8).concat(writeVarintSigned(value)));
}
// Reads a varint as int32: a 10-byte varint carries a negative value in its low 32 bits.
function readInt32(b, p) {
  var lo = 0, i = 0;
  for (;;) {
    if (p >= b.length) throw new Error("truncated varint");
    var c = b[p++];
    if (i < 5) lo |= (c & 0x7f) << (7 * i);
    i++;
    if ((c & 0x80) === 0) break;
  }
  return i > 5 ? lo | 0 : lo >>> 0;
}
function utf8Encode(s) {
  var out = [];
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
      c = 0x10000 + ((c - 0xd800) << 10) + (s.charCodeAt(++i) - 0xdc00);
    }
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return new Uint8Array(out);
}
function utf8Decode(b) {
  var s = "", i = 0;
  while (i < b.length) {
    var c = b[i++];
    if (c < 0x80) s += String.fromCharCode(c);
    else if (c < 0xe0) s += String.fromCharCode(((c & 31) << 6) | (b[i++] & 63));
    else if (c < 0xf0) s += String.fromCharCode(((c & 15) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63));
    else {
      var cp = ((c & 7) << 18) | ((b[i++] & 63) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63);
      cp -= 0x10000;
      s += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 1023));
    }
  }
  return s;
}
// Rewrites the payload of the fields numbered "no" through "fn"; the other fields are copied as they are.
function mapField(b, no, fn) {
  var fields = parseFields(b), out = [], hit = false;
  for (var i = 0; i < fields.length; i++) {
    var f = fields[i];
    if (f.no === no && f.wire === 2) {
      hit = true;
      var r = fn(f.payload);
      if (r !== null) out.push(encodeLengthDelimited(no, r));
    } else out.push(f.raw);
  }
  return { bytes: concat(out), hit: hit };
}

// ---------------------------------------------------------------------------------------------------
// Assigned values (remote configuration).

function decodeAssignedValue(payload) {
  var v = { scope: "", name: "", metadata: null, kind: null, value: null, raw: payload };
  var fields = parseFields(payload);
  for (var i = 0; i < fields.length; i++) {
    var f = fields[i];
    if (f.no === 1 && f.wire === 2) {
      var id = parseFields(f.payload);
      for (var j = 0; j < id.length; j++) {
        if (id[j].no === 1 && id[j].wire === 2) v.scope = utf8Decode(id[j].payload);
        if (id[j].no === 2 && id[j].wire === 2) v.name = utf8Decode(id[j].payload);
      }
    } else if (f.no === 2 && f.wire === 2) v.metadata = f.raw;
    else if ((f.no === 3 || f.no === 4 || f.no === 5) && f.wire === 2) {
      var inner = parseFields(f.payload);
      v.kind = f.no === 3 ? "bool" : f.no === 4 ? "int" : "enum";
      v.value = v.kind === "bool" ? false : v.kind === "int" ? 0 : "";
      for (var k = 0; k < inner.length; k++) {
        if (inner[k].no !== 1) continue;
        if (v.kind === "enum" && inner[k].wire === 2) v.value = utf8Decode(inner[k].payload);
        else if (v.kind !== "enum" && inner[k].wire === 0) {
          var n = readInt32(inner[k].raw, readVarint(inner[k].raw, 0).pos);
          v.value = v.kind === "bool" ? n !== 0 : n;
        }
      }
    }
  }
  return v;
}
function encodeAssignedValue(v) {
  var parts = [];
  parts.push(encodeLengthDelimited(1, concat([encodeLengthDelimited(1, utf8Encode(v.scope)), encodeLengthDelimited(2, utf8Encode(v.name))])));
  if (v.metadata) parts.push(v.metadata);
  if (v.kind === "bool") parts.push(encodeLengthDelimited(3, v.value ? encodeVarintField(1, 1) : new Uint8Array(0)));
  else if (v.kind === "int") parts.push(encodeLengthDelimited(4, v.value ? encodeVarintField(1, v.value) : new Uint8Array(0)));
  else if (v.kind === "enum") parts.push(encodeLengthDelimited(5, encodeLengthDelimited(1, utf8Encode(v.value))));
  return concat(parts);
}
function encodePackedMetadata(policyId, realmIdx, externalRealmId, realms) {
  var parts = [];
  if (policyId) parts.push(encodeVarintField(1, Number(policyId)));
  if (realmIdx >= 0 && realms[realmIdx]) parts.push(encodeLengthDelimited(2, utf8Encode(realms[realmIdx])));
  if (externalRealmId) parts.push(encodeVarintField(3, Number(externalRealmId)));
  return encodeLengthDelimited(2, concat(parts));
}
function getSnapshotCommon() {
  if (!SNAPSHOT_CACHE.common) SNAPSHOT_CACHE.common = JSON.parse(SNAPSHOT_COMMON_JSON);
  return SNAPSHOT_CACHE.common;
}
function getSnapshotData(name) {
  var key = name === "legacy" ? "legacy" : "v9_1_76";
  if (!SNAPSHOT_CACHE[key]) {
    SNAPSHOT_CACHE[key] = JSON.parse(key === "legacy" ? SNAPSHOT_LEGACY_JSON : SNAPSHOT_V9176_JSON);
  }
  return SNAPSHOT_CACHE[key];
}
function snapshotValues(snapshot) {
  var common = getSnapshotCommon();
  var scopes = common.scopes;
  var realms = common.realms;
  var groups = [common.shared, snapshot.values];
  var out = [];
  for (var g = 0; g < groups.length; g++) {
    var rows = groups[g];
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var rawVal = row[2];
      var kind = typeof rawVal === "boolean" ? "bool" : typeof rawVal === "number" ? "int" : "enum";
      out.push({
        scope: scopes[row[0]],
        name: row[1],
        metadata: row.length > 3 ? encodePackedMetadata(row[3], row[4], row[5], realms) : null,
        kind: kind,
        value: rawVal,
      });
    }
  }
  return out;
}
function isCohortAdOrUpsellFlag(scope, name) {
  if (COHORT_KEEP.test(name)) return false;
  var tokens = (scope + "." + name).toLowerCase().split(/[^a-z0-9]+/);
  for (var i = 0; i < tokens.length; i++) if (COHORT_TOKENS[tokens[i]] === 1) return true;
  return false;
}
function applyRules(values, stats) {
  for (var r = 0; r < RULES.length; r++) {
    var rule = RULES[r], name = rule[0], scope = rule[1], action = rule[2], value = rule[3], matched = 0;
    for (var i = values.length - 1; i >= 0; i--) {
      var v = values[i];
      if ((name !== null && v.name !== name) || (scope !== null && v.scope !== scope)) continue;
      matched++;
      if (action === "remove") values.splice(i, 1);
      else if (action === "setEnum") { v.kind = "enum"; v.value = value; }
      else { v.kind = "bool"; v.value = value; }
    }
    if (matched === 0 && action === "forceBool") {
      values.push({ scope: scope, name: name, metadata: null, kind: "bool", value: value });
      matched = 1;
    }
    if (matched) stats.rules += matched;
  }
  for (var j = 0; j < values.length; j++) {
    var w = values[j];
    if (w.kind === "bool" && w.value === true && isCohortAdOrUpsellFlag(w.scope, w.name)) {
      w.value = false;
      stats.cohort++;
    }
  }
}
function getLiveAssignmentMode(scope, name) {
  var key = scope + "." + name;
  if (LIVE_ASSIGNMENT_KEYS.hasOwnProperty(key)) return LIVE_ASSIGNMENT_KEYS[key];
  if (/translat/i.test(scope) || /translat/i.test(name)) return "fallback";
  if (scope === "ios-feature-lyrics") return "fallback";
  return null;
}
function patchConfiguration(payload, snapshotName, stats) {
  var fields = parseFields(payload), live = [], liveKeys = {}, values = [], others = [];
  for (var i = 0; i < fields.length; i++) {
    var f = fields[i];
    if (f.no === 3 && f.wire === 2) {
      var v = decodeAssignedValue(f.payload), key = v.scope + "." + v.name;
      values.push(v);
      if (getLiveAssignmentMode(v.scope, v.name) !== null) {
        live.push(v);
        liveKeys[key] = true;
      }
    } else others.push(f);
  }
  stats.serverValues = values.length;
  var out = [];
  var snapshot = snapshotName ? getSnapshotData(snapshotName) : null;
  if (snapshot) {
    out.push(encodeLengthDelimited(1, utf8Encode(snapshot.configurationAssignmentId)));
    out.push(encodeVarintField(2, Number(snapshot.fetchTimeMillis)));
    values = snapshotValues(snapshot);
    for (var k = values.length - 1; k >= 0; k--) {
      var snapKey = values[k].scope + "." + values[k].name;
      var mode = getLiveAssignmentMode(values[k].scope, values[k].name);
      if (mode === "server" || (mode === "fallback" && liveKeys[snapKey] === true)) values.splice(k, 1);
    }
    for (var l = 0; l < live.length; l++) values.push(live[l]);
    stats.live = live.length;
  } else {
    for (var o = 0; o < others.length; o++) if (others[o].no !== 4) out.push(others[o].raw);
  }
  applyRules(values, stats);
  for (var m = 0; m < values.length; m++) out.push(encodeLengthDelimited(3, encodeAssignedValue(values[m])));
  if (snapshot) out.push(encodeVarintField(4, Number(snapshot.policySnapshotId)));
  else for (var q = 0; q < others.length; q++) if (others[q].no === 4) out.push(others[q].raw);
  stats.values = values.length;
  return concat(out);
}

// ---------------------------------------------------------------------------------------------------
// Account attributes.

function decodeAttributes(payload) {
  var entries = [], order = [], byKey = {}, fields = parseFields(payload);
  for (var i = 0; i < fields.length; i++) {
    var f = fields[i];
    if (f.no !== 1 || f.wire !== 2) { entries.push({ raw: f.raw }); continue; }
    var kv = parseFields(f.payload), key = null, value = null;
    for (var j = 0; j < kv.length; j++) {
      if (kv[j].no === 1 && kv[j].wire === 2) key = utf8Decode(kv[j].payload);
      if (kv[j].no === 2 && kv[j].wire === 2) value = kv[j].payload;
    }
    if (key === null) { entries.push({ raw: f.raw }); continue; }
    if (byKey[key] === undefined) order.push(key);
    byKey[key] = { raw: value };
  }
  return { entries: entries, order: order, byKey: byKey };
}
// The attribute value is a oneof: a false bool is written explicitly, an empty message would mean "unset".
function attrBool(v) { return { raw: encodeVarintField(2, v ? 1 : 0) }; }
function attrString(s) { return { raw: encodeLengthDelimited(4, utf8Encode(s)) }; }
function attrStringValue(a) {
  if (!a || !a.raw) return null;
  var fields = parseFields(a.raw);
  for (var i = 0; i < fields.length; i++) if (fields[i].no === 4 && fields[i].wire === 2) return utf8Decode(fields[i].payload);
  return null;
}
function patchAttributes(payload, stats) {
  var map = decodeAttributes(payload), byKey = map.byKey, order = map.order, i;
  var authoritative = {};
  for (i = 0; i < SERVER_AUTHORITATIVE_ATTRIBUTES.length; i++) {
    var n = SERVER_AUTHORITATIVE_ATTRIBUTES[i];
    if (byKey[n] !== undefined) authoritative[n] = byKey[n];
  }
  stats.accountType = attrStringValue(byKey["type"]);
  function set(key, value) {
    if (byKey[key] === undefined) order.push(key);
    byKey[key] = value;
  }
  function unset(key) {
    if (byKey[key] === undefined) return;
    delete byKey[key];
    order.splice(order.indexOf(key), 1);
  }
  var oneYearFromNow = new Date();
  oneYearFromNow.setUTCFullYear(oneYearFromNow.getUTCFullYear() + 1);
  var isoDate = oneYearFromNow.toISOString().replace(/\.\d{3}Z$/, "Z");

  set("ads", attrBool(false));
  set("ab-ad-player-targeting", attrString("0"));
  set("allow-advertising-id-transmission", attrBool(false));
  set("restrict-advertising-id-transmission", attrBool(true));
  set("can_use_superbird", attrBool(true));
  set("enable-crossfade-product-state", attrString("1"));
  set("enable-gapless-product-state", attrString("1"));
  set("catalogue", attrString("premium"));
  set("financial-product", attrString("pr:premium,tc:0"));
  set("is-eligible-premium-unboxing", attrBool(true));
  set("name", attrString("Spotify Premium"));
  set("nft-disabled", attrString("1"));
  set("on-demand", attrBool(true));
  set("payments-initial-campaign", attrString("default"));
  set("player-license", attrString("premium"));
  set("player-license-v2", attrString("premium"));
  set("product-expiry", attrString(isoDate));
  set("shuffle-eligible", attrBool(true));
  set("streaming-rules", attrString(""));
  set("subscription-enddate", attrString(isoDate));
  set("type", attrString("premium"));
  set("unrestricted", attrBool(true));
  set("high-bitrate", attrBool(true));
  set("loudness-levels", attrString("1:-5.0,0.0,3.0:-2.0"));
  set("pick-and-shuffle", attrBool(false));
  set("mixing-tools", attrString("EDIT"));
  set("your-library-tags", attrBool(true));
  set("libspotify", attrBool(true));
  set("mobile", attrBool(true));

  unset("ad-use-adlogic");
  unset("ad-catalogues");
  unset("shuffle");
  unset("payment-state");
  unset("last-premium-activation-date");
  unset("on-demand-trial");
  unset("on-demand-trial-in-progress");
  unset("smart-shuffle");
  unset("at-signal");
  unset("feature-set-id-masked");
  unset("strider-key");
  unset("is-eligible-for-trial");
  unset("is-eligible-for-upsell");
  unset("upsell-state");
  unset("ad-session-persistence");
  unset("ad-formats-preroll-video");
  unset("is-premium-eligible");
  for (i = 1; i <= 100; i++) unset("is-premium-eligible-v" + i);

  // The real entitlements win over everything above.
  for (i = 0; i < SERVER_AUTHORITATIVE_ATTRIBUTES.length; i++) {
    var a = SERVER_AUTHORITATIVE_ATTRIBUTES[i];
    if (authoritative[a] !== undefined) set(a, authoritative[a]);
    else unset(a);
  }

  var out = [];
  for (i = 0; i < map.entries.length; i++) out.push(map.entries[i].raw);
  for (i = 0; i < order.length; i++) {
    var entry = concat([encodeLengthDelimited(1, utf8Encode(order[i])), encodeLengthDelimited(2, byKey[order[i]].raw)]);
    out.push(encodeLengthDelimited(1, entry));
  }
  stats.attributes = order.length;
  return concat(out);
}

// ---------------------------------------------------------------------------------------------------
// Message walk.

function patchUcs(payload, snapshotName, stats) {
  var r = mapField(payload, 1, function (resolve) {
    return mapField(resolve, 1, function (configuration) {
      stats.configuration = true;
      return patchConfiguration(configuration, snapshotName, stats);
    }).bytes;
  });
  var a = mapField(r.bytes, 3, function (attributes) {
    stats.attributesFound = true;
    return patchAttributes(attributes, stats);
  });
  return a.bytes;
}
function patchCustomize(payload, snapshotName, stats) {
  return mapField(payload, 1, function (ucs) { return patchUcs(ucs, snapshotName, stats); }).bytes;
}
// Layout checks for the top-level messages: bytes that do not parse are simply not that message.
function tryParse(b) {
  try {
    return parseFields(b);
  } catch (e) {
    return null;
  }
}
// Top-level ResolveConfiguration (remote-config-resolver): recognized by its assigned values in field 3.
function looksLikeConfiguration(payload) {
  var fields = tryParse(payload), found = 0;
  if (!fields) return false;
  for (var i = 0; i < fields.length; i++) {
    if (fields[i].no === 3 && fields[i].wire === 2) {
      var v = null;
      try {
        v = decodeAssignedValue(fields[i].payload);
      } catch (e) {}
      if (!v || !v.scope || !v.name) return false;
      found++;
    } else if (fields[i].no > 4) return false;
  }
  return found > 0;
}
// Top-level AccountAttributesResponse (nebula): map entries in field 1 with a string key and a message value.
function looksLikeAttributes(payload) {
  var fields = tryParse(payload), found = 0;
  if (!fields) return false;
  for (var i = 0; i < fields.length; i++) {
    if (fields[i].no !== 1 || fields[i].wire !== 2) return false;
    var kv = tryParse(fields[i].payload), key = false, value = false;
    if (!kv) return false;
    for (var j = 0; j < kv.length; j++) {
      if (kv[j].no === 1 && kv[j].wire === 2) key = true;
      else if (kv[j].no === 2 && kv[j].wire === 2 && tryParse(kv[j].payload)) value = true;
      else return false;
    }
    if (!key || !value) return false;
    found++;
  }
  return found > 0;
}
function describeLayout(payload) {
  var fields = parseFields(payload), out = [];
  for (var i = 0; i < fields.length && i < 12; i++) out.push(fields[i].no + ":" + fields[i].wire + ":" + fields[i].raw.length);
  return "[" + out.join(" ") + "]";
}
function patchBootstrap(payload, snapshotName, stats) {
  var withoutTrials = mapField(payload, 3, function () { stats.trialsRemoved = true; return null; }).bytes;
  return mapField(withoutTrials, 2, function (wrapper) {
    return mapField(wrapper, 1, function (success) {
      return mapField(success, 1, function (customize) { return patchCustomize(customize, snapshotName, stats); }).bytes;
    }).bytes;
  }).bytes;
}

// ---------------------------------------------------------------------------------------------------
// Runtime.

function headerValue(headers, name) {
  if (!headers) return "";
  var keys = Object.keys(headers), lower = name.toLowerCase();
  for (var i = 0; i < keys.length; i++) if (keys[i].toLowerCase() === lower) return String(headers[keys[i]]);
  return "";
}
// App version from the request: "Spotify/9.1.98 iOS/26.1 (...)" or the spotify-app-version header.
function appVersion(request) {
  var ua = headerValue(request.headers, "User-Agent"), m = /Spotify\/(\d+(?:\.\d+)+)/i.exec(ua);
  var s = m ? m[1] : headerValue(request.headers, "spotify-app-version");
  m = /^(\d+)\.(\d+)\.(\d+)/.exec(s);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}
function versionAtLeast(v, min) {
  for (var i = 0; i < 3; i++) {
    if (v[i] > min[i]) return true;
    if (v[i] < min[i]) return false;
  }
  return true;
}
function pickSnapshotName(version) {
  if (version && !versionAtLeast(version, SNAPSHOT_SWITCH_VERSION)) return "legacy";
  return "9.1.76";
}
function toBytes(body) {
  if (body instanceof Uint8Array) return body;
  if (body instanceof ArrayBuffer) return new Uint8Array(body);
  if (typeof body === "string") return utf8Encode(body);
  return null;
}
var REAL_PREMIUM_STORE_KEY = "spotify_proto_real_premium";
function isRealPremiumAttributes(payload) {
  var map = decodeAttributes(payload);
  var type = attrStringValue(map.byKey["type"]);
  var catalogue = attrStringValue(map.byKey["catalogue"]);
  return (
    type !== null &&
    catalogue !== null &&
    type.toLowerCase() === "premium" &&
    catalogue.toLowerCase() === "premium"
  );
}
function readRealPremiumFlag() {
  try {
    if (typeof $persistentStore !== "undefined" && typeof $persistentStore.read === "function") {
      return $persistentStore.read(REAL_PREMIUM_STORE_KEY) === "1";
    }
    if (typeof $prefs !== "undefined" && typeof $prefs.valueForKey === "function") {
      return $prefs.valueForKey(REAL_PREMIUM_STORE_KEY) === "1";
    }
  } catch (e) {}
  return false;
}
function writeRealPremiumFlag(isPremium) {
  var val = isPremium ? "1" : "0";
  try {
    if (typeof $persistentStore !== "undefined" && typeof $persistentStore.write === "function") {
      $persistentStore.write(val, REAL_PREMIUM_STORE_KEY);
    } else if (typeof $prefs !== "undefined" && typeof $prefs.setValueForKey === "function") {
      $prefs.setValueForKey(val, REAL_PREMIUM_STORE_KEY);
    }
  } catch (e) {}
}
function findFieldPayload(buf, no) {
  var fields = parseFields(buf);
  for (var i = 0; i < fields.length; i++) {
    if (fields[i].no === no && fields[i].wire === 2) return fields[i].payload;
  }
  return null;
}
function extractUcsAttributes(ucsPayload) {
  return ucsPayload ? findFieldPayload(ucsPayload, 3) : null;
}
function extractAttributesForKind(kind, body) {
  var customize = null;
  if (kind === "customize") customize = body;
  else if (kind === "bootstrap") {
    var wrapper = findFieldPayload(body, 2);
    var success = wrapper ? findFieldPayload(wrapper, 1) : null;
    customize = success ? findFieldPayload(success, 1) : null;
  }
  var ucs = customize ? findFieldPayload(customize, 1) : null;
  return extractUcsAttributes(ucs);
}
function finish(bytes) {
  if (typeof $prefs !== "undefined" && typeof $task !== "undefined") {
    $done({ bodyBytes: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) });
  } else $done({ body: bytes });
}
function main() {
  var status = $response.status !== undefined ? $response.status : $response.statusCode;
  if (status !== 200) {
    console.log("spotify-proto: status " + status + ", pass-through");
    return $done({});
  }
  var url = String($request.url || ""), method = String($request.method || "").toUpperCase();
  var kind = /bootstrap\/v1\/bootstrap/.test(url)
    ? "bootstrap"
    : /user-customization-service\/v1\/customize/.test(url)
      ? "customize"
      : /remote-config-resolver\/v\d+\/configuration/.test(url)
        ? "configuration"
        : /nebula\/v\d+\/configuration\/attributes/.test(url)
          ? "attributes"
          : null;
  if (!kind || (method !== "POST" && kind !== "attributes")) {
    console.log("spotify-proto: unexpected request " + method + " " + url);
    return $done({});
  }
  var body = toBytes($response.body);
  if (!body || !body.length) {
    console.log("spotify-proto: empty body, pass-through");
    return $done({});
  }
  var version = appVersion($request), snapshotName = pickSnapshotName(version);
  var stats = { rules: 0, cohort: 0, values: 0, serverValues: 0, live: 0, attributes: 0 };
  var out;
  if (kind === "bootstrap" || kind === "customize") {
    var rawAttrs = extractAttributesForKind(kind, body);
    if (rawAttrs !== null) {
      if (isRealPremiumAttributes(rawAttrs)) {
        writeRealPremiumFlag(true);
        console.log("spotify-proto: " + kind + " real premium account detected, pass-through");
        return $done({});
      }
      writeRealPremiumFlag(false);
    }
    out = kind === "bootstrap" ? patchBootstrap(body, snapshotName, stats) : patchCustomize(body, snapshotName, stats);
  } else if (kind === "configuration") {
    if (readRealPremiumFlag() === true) {
      console.log("spotify-proto: configuration skipped for real premium account, pass-through");
      return $done({});
    }
    // ResolveResponse wraps the configuration in field 1; a bare configuration is accepted as well.
    var top = tryParse(body);
    if (top && top.length === 1 && top[0].no === 1 && top[0].wire === 2 && looksLikeConfiguration(top[0].payload)) {
      stats.configuration = true;
      out = mapField(body, 1, function (configuration) {
        return patchConfiguration(configuration, snapshotName, stats);
      }).bytes;
    } else if (looksLikeConfiguration(body)) {
      stats.configuration = true;
      out = patchConfiguration(body, snapshotName, stats);
    } else {
      console.log("spotify-proto: configuration has an unknown layout " + describeLayout(body) + ", pass-through");
      return $done({});
    }
  } else {
    if (!looksLikeAttributes(body)) {
      console.log("spotify-proto: attributes have an unknown layout " + describeLayout(body) + ", pass-through");
      return $done({});
    }
    if (isRealPremiumAttributes(body)) {
      writeRealPremiumFlag(true);
      console.log("spotify-proto: attributes real premium account detected, pass-through");
      return $done({});
    }
    writeRealPremiumFlag(false);
    stats.attributesFound = true;
    out = patchAttributes(body, stats);
  }
  if (!stats.configuration && !stats.attributesFound) {
    console.log("spotify-proto: " + kind + " has no configuration or attributes, pass-through");
    return $done({});
  }
  console.log(
    "spotify-proto: " + kind + " app=" + (version ? version.join(".") : "unknown") + " snapshot=" + snapshotName +
      " values=" + stats.serverValues + "->" + stats.values + " (live " + stats.live + ", rules " + stats.rules +
      ", cohort " + stats.cohort + ") attributes=" + stats.attributes + " type=" + stats.accountType +
      (stats.trialsRemoved ? " trials-removed" : "") + " bytes=" + body.length + "->" + out.length,
  );
  finish(out);
}
try {
  main();
} catch (e) {
  console.log("spotify-proto: error " + (e && e.message ? e.message : e) + ", pass-through");
  $done({});
}
